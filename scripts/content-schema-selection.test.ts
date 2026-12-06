import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(
  new URL("./check-content-schema.ts", import.meta.url),
);
const loader = import.meta.resolve("tsx");
const frontmatter = "---\ntitle: Приклад\ntype: AdministrativeArea\n---\n";
const valid = frontmatter + "## Історія\n\nІсторичний виклад.\n";
const invalid = frontmatter + "## Інше\n\nІсторичний виклад.\n";
const article = "content/organization/Приклад [1].md";

function repository(t: TestContext, commandDirectory = ".") {
  const cwd = mkdtempSync(path.join(tmpdir(), "sharhoroots-schema-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args: string[]) =>
    execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  git("init", "-q");
  git("config", "core.hooksPath", path.join(cwd, "no-hooks"));
  git("config", "user.name", "Content schema tests");
  git("config", "user.email", "schema@example.test");
  git("config", "commit.gpgsign", "false");
  for (const directory of ["organization", "registrar", "settlement"]) {
    mkdirSync(path.join(cwd, "content", directory), { recursive: true });
  }

  return {
    git,
    write(file: string, contents: string) {
      writeFileSync(path.join(cwd, file), contents);
    },
    remove(file: string) {
      rmSync(path.join(cwd, file));
    },
    linkDirectory(file: string, target: string) {
      mkdirSync(path.join(cwd, target), { recursive: true });
      symlinkSync(path.join(cwd, target), path.join(cwd, file), "junction");
    },
    commit() {
      git("add", "--", "content");
      git("commit", "--quiet", "-m", "Fixture");
      return git("rev-parse", "HEAD").trim();
    },
    check(status: number, ...args: string[]) {
      const result = spawnSync(
        process.execPath,
        ["--import", loader, script, ...args],
        {
          cwd: path.join(cwd, commandDirectory),
          encoding: "utf8",
        },
      );
      if (result.error) throw result.error;
      const output = result.stdout + result.stderr;
      assert.equal(result.status, status, output);
      return output;
    },
  };
}

test("changed-file validation skips untouched legacy violations and checks the whole edited file", (t) => {
  const repo = repository(t);
  const legacy = "content/settlement/legacy.md";
  const legacyViolation =
    /content\/settlement\/legacy\.md:9 \[settlement\] Section «Реєстратори» is out of order/;
  const history = "## Історія\n\nІсторичний виклад.\n\n";
  const registrars = "## Реєстратори\n\nГромада.\n\n";
  const legacyContents = frontmatter + history + registrars;
  repo.write(legacy, legacyContents);
  repo.write(article, valid);
  repo.commit();

  repo.write(article, valid + "\nУточнення.\n");
  assert.match(repo.check(0), /Checked 1 files/);
  assert.match(repo.check(1, "--all"), legacyViolation);
  assert.match(repo.check(1, legacy), legacyViolation);
  assert.match(repo.check(0, article), /Checked 1 files/);

  repo.write(legacy, legacyContents + "Уточнення.\n");
  assert.match(repo.check(1, "--changed"), legacyViolation);
  repo.git("add", "--", legacy);
  assert.match(repo.check(1, "--staged"), legacyViolation);
  repo.write(legacy, frontmatter + registrars + history);
  assert.match(repo.check(0, "--changed"), /Checked 2 files/);
  repo.remove(legacy);
  assert.match(repo.check(0, "--changed"), /Checked 1 files/);
});

test("an untracked settlement is validated before staging and on the first commit", (t) => {
  const repo = repository(t);
  const settlement = "content/settlement/Приклад [1].md";
  repo.write(settlement, frontmatter + "## Кладовища\n\nІсторичний виклад.\n");
  const violation =
    /Приклад \[1\]\.md:5 \[settlement\] Unrecognized H2 heading «Кладовища»/;
  assert.match(repo.check(1, "--changed"), violation);
  assert.match(repo.check(0, "--staged"), /Checked 0 files/);

  repo.git("add", "--", settlement);
  assert.match(repo.check(1, "--staged"), violation);

  const head = repo.commit();
  const emptyTree = repo.git("hash-object", "-t", "tree", "/dev/null").trim();
  assert.match(repo.check(1, "--range", emptyTree, head), violation);
});

test("staged validation and working-tree validation read different versions", (t) => {
  const repo = repository(t);
  repo.write(article, valid);
  repo.commit();
  repo.write(article, valid + "\nПідготовлене уточнення.\n");
  repo.git("add", "--", article);
  repo.write(article, invalid);

  assert.match(repo.check(0, "--staged"), /Checked 1 files/);
  assert.match(repo.check(1, "--changed"), /Unrecognized H2/);

  repo.git("add", "--", article);
  repo.write(article, valid);
  assert.match(repo.check(1, "--staged"), /Unrecognized H2/);
  assert.match(repo.check(0, "--changed"), /Checked 1 files/);
  repo.remove(article);
  assert.match(repo.check(1, "--staged"), /Unrecognized H2/);
  assert.match(repo.check(0, "--changed"), /Checked 0 files/);
  repo.git("add", "-u");
  assert.match(repo.check(0, "--staged"), /Checked 0 files/);
});

test("working, staged, and committed moves apply the destination directory schema", (t) => {
  const repo = repository(t);
  const registrar = "content/registrar/джерело.md";
  const settlement = "content/settlement/перейменовано.md";
  repo.write(
    registrar,
    frontmatter + "## Територія\n\nГромада.\n\n## Метричні книги\n\nОпис.\n",
  );
  const base = repo.commit();
  assert.match(repo.check(0, registrar), /Checked 1 files/);
  repo.git("mv", "--", registrar, article);

  const unrecognized =
    /content\/organization\/.*:9 \[organization\] Unrecognized H2 heading «Метричні книги»/;
  assert.match(repo.check(1, "--staged"), unrecognized);
  assert.match(repo.check(1, "--changed"), unrecognized);
  const renamedCommit = repo.commit();
  assert.match(repo.check(1, "--range", base, renamedCommit), unrecognized);

  repo.git("mv", "--", article, settlement);
  const settlementViolation =
    /content\/settlement\/.*:5 \[settlement\] Unrecognized H2 heading «Територія»/;
  assert.match(repo.check(1, "--staged"), settlementViolation);
  assert.match(repo.check(1, "--changed"), settlementViolation);
  const settlementCommit = repo.commit();
  assert.match(
    repo.check(1, "--range", renamedCommit, settlementCommit),
    settlementViolation,
  );
});

test("selects the same schema from a nested working directory", (t) => {
  const repo = repository(t, "content/organization");
  repo.write(article, invalid);
  const violation =
    /content\/organization\/Приклад \[1\]\.md:5 \[organization\] Unrecognized H2/;
  assert.match(repo.check(1, "Приклад [1].md"), violation);
  assert.match(repo.check(1, "--changed"), violation);
});

test("range validation ignores both local edits and untouched invalid legacy files", (t) => {
  const repo = repository(t);
  repo.write(article, valid);
  repo.write("content/registrar/legacy.md", invalid);
  const base = repo.commit();
  repo.write(article, valid + "\nУточнення.\n");
  const head = repo.commit();
  repo.write(article, invalid);

  assert.match(repo.check(0, "--range", base, head), /Checked 1 files/);
  assert.match(repo.check(1, "--changed"), /Unrecognized H2/);
});

test("malformed YAML does not mask structural violations on newly added files", (t) => {
  const repo = repository(t);
  const replacement = "content/registrar/replacement.md";
  repo.write(article, valid);
  const base = repo.commit();
  repo.remove(article);
  repo.write(replacement, "---\ntype: [\n---\n\n## Парафія\n\nТекст.\n");
  const violation =
    /content\/registrar\/replacement\.md:5 \[registrar\] Unrecognized H2/;
  assert.match(repo.check(1, "--changed"), violation);
  const head = repo.commit();
  assert.match(repo.check(1, "--range", base, head), violation);
});

test("every mode limits schema validation to Markdown under content/", (t) => {
  const repo = repository(t);
  const outside = "outside.md";
  repo.write(outside, invalid);
  repo.write("content/ignored.txt", invalid);
  assert.match(repo.check(0, "--changed"), /Checked 0 files/);

  repo.git("add", "--", outside, "content/ignored.txt");
  assert.match(repo.check(0, "--staged"), /Checked 0 files/);
  assert.match(repo.check(0, "--all"), /Checked 0 files/);
  assert.match(repo.check(1, outside), /Specify Markdown files under content/);

  const base = repo.commit();
  repo.write(outside, invalid + "\nІнший виклад.\n");
  repo.git("add", "--", outside);
  const head = repo.commit();
  assert.match(repo.check(0, "--range", base, head), /Checked 0 files/);

  repo.git("mv", "--", outside, article);
  assert.match(
    repo.check(1, "--staged"),
    /Приклад \[1\]\.md:5 .*Unrecognized H2/,
  );
  repo.commit();
  repo.git("mv", "--", article, outside);
  assert.match(repo.check(0, "--staged"), /Checked 0 files/);
});

test("does not open files reached through a directory symlink outside content/", (t) => {
  const repo = repository(t);
  repo.linkDirectory("content/linked", "notes");
  repo.write("notes/outside.md", invalid);
  assert.match(repo.check(0, "--all"), /Checked 0 files/);
  assert.match(repo.check(0, "--changed"), /Checked 0 files/);
  assert.match(
    repo.check(1, "content/linked/outside.md"),
    /Path resolves outside content/,
  );
});
