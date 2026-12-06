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
const article = "content/Приклад [1].md";

function repository(t: TestContext) {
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
  mkdirSync(path.join(cwd, "content"));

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
          cwd,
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
  const legacy = "content/legacy.md";
  repo.write(legacy, invalid);
  repo.write(article, valid);
  repo.commit();

  repo.write(article, valid + "\nУточнення.\n");
  assert.match(repo.check(0), /Checked 1 entities/);
  assert.match(
    repo.check(1, "--all"),
    /content\/legacy\.md:5 .*Unrecognized H2/,
  );
  assert.match(repo.check(0, article), /Checked 1 entities/);

  repo.write(legacy, invalid + "\nУточнення.\n");
  assert.match(
    repo.check(1, "--changed"),
    /content\/legacy\.md:5 .*Unrecognized H2/,
  );
  repo.remove(legacy);
  assert.match(repo.check(0, "--changed"), /Checked 1 entities/);
});

test("untracked invalid files are selected before staging and on the first commit", (t) => {
  const repo = repository(t);
  repo.write(article, invalid);
  assert.match(
    repo.check(1, "--changed"),
    /Приклад \[1\]\.md:5 .*Unrecognized H2/,
  );
  assert.match(repo.check(0, "--staged"), /Checked 0 entities/);

  repo.git("add", "--", article);
  assert.match(
    repo.check(1, "--staged"),
    /Приклад \[1\]\.md:5 .*Unrecognized H2/,
  );

  const head = repo.commit();
  const emptyTree = repo.git("hash-object", "-t", "tree", "/dev/null").trim();
  assert.match(repo.check(1, "--range", emptyTree, head), /Unrecognized H2/);
});

test("staged validation and working-tree validation read different versions", (t) => {
  const repo = repository(t);
  repo.write(article, valid);
  repo.commit();
  repo.write(article, valid + "\nПідготовлене уточнення.\n");
  repo.git("add", "--", article);
  repo.write(article, invalid);

  assert.match(repo.check(0, "--staged"), /Checked 1 entities/);
  assert.match(repo.check(1, "--changed"), /Unrecognized H2/);

  repo.git("add", "--", article);
  repo.write(article, valid);
  assert.match(repo.check(1, "--staged"), /Unrecognized H2/);
  assert.match(repo.check(0, "--changed"), /Checked 1 entities/);
  repo.remove(article);
  assert.match(repo.check(1, "--staged"), /Unrecognized H2/);
  assert.match(repo.check(0, "--changed"), /Checked 0 entities/);
  repo.git("add", "-u");
  assert.match(repo.check(0, "--staged"), /Checked 0 entities/);
});

test("staged and committed renames validate the destination and preserve prior type information", (t) => {
  const repo = repository(t);
  const renamed = "content/перейменовано.md";
  const body = Array.from(
    { length: 20 },
    (_, index) => `Рядок тексту ${index}.\n`,
  ).join("");
  repo.write(article, invalid + body);
  const base = repo.commit();
  repo.git("mv", "--", article, renamed);

  const unrecognized = /content\/перейменовано\.md:5 .*Unrecognized H2/;
  assert.match(repo.check(1, "--staged"), unrecognized);
  assert.match(repo.check(1, "--changed"), unrecognized);
  const renamedCommit = repo.commit();
  assert.match(repo.check(1, "--range", base, renamedCommit), unrecognized);

  repo.write(
    renamed,
    (invalid + body).replace("AdministrativeArea", "[AdministrativeArea"),
  );
  assert.match(repo.check(1, renamed), /Cannot resolve.*Fix malformed YAML/);
  const malformedCommit = repo.commit();
  assert.match(
    repo.check(1, "--range", base, malformedCommit),
    /Cannot resolve.*Fix malformed YAML/,
  );
});

test("rejects a malformed worktree type and allows a valid staged type correction", (t) => {
  const repo = repository(t);
  repo.write(article, valid);
  repo.git("add", "--", article);
  repo.write(article, valid.replace("AdministrativeArea", "null"));
  assert.match(repo.check(1, "--changed"), /Cannot resolve the type/);
  assert.match(repo.check(0, "--staged"), /Checked 1 entities/);
  repo.write(article, valid);
  repo.commit();

  repo.write(article, invalid.replace("AdministrativeArea", "Place"));
  repo.git("add", "--", article);
  assert.match(repo.check(0, "--staged"), /Checked 0 entities/);
});

test("range validation ignores both local edits and untouched invalid legacy files", (t) => {
  const repo = repository(t);
  repo.write(article, valid);
  repo.write("content/legacy.md", invalid);
  const base = repo.commit();
  repo.write(article, valid + "\nУточнення.\n");
  const head = repo.commit();
  repo.write(article, invalid);

  assert.match(repo.check(0, "--range", base, head), /Checked 1 entities/);
  assert.match(repo.check(1, "--changed"), /Unrecognized H2/);
});

test("an unreadable addition fails even when Git cannot match it to a deletion", (t) => {
  const repo = repository(t);
  const replacement = "content/replacement.md";
  repo.write(article, valid);
  const base = repo.commit();
  repo.remove(article);
  repo.write(replacement, "---\ntype: [\n---\n");
  assert.match(
    repo.check(1, "--changed"),
    /content\/replacement\.md:.*\[Unresolved type\]/,
  );
  const head = repo.commit();
  assert.match(
    repo.check(1, "--range", base, head),
    /content\/replacement\.md:.*\[Unresolved type\]/,
  );
});

test("every mode limits schema validation to Markdown under content/", (t) => {
  const repo = repository(t);
  const outside = "outside.md";
  repo.write(outside, invalid);
  repo.write("content/ignored.txt", invalid);
  assert.match(repo.check(0, "--changed"), /Checked 0 entities/);

  repo.git("add", "--", outside, "content/ignored.txt");
  assert.match(repo.check(0, "--staged"), /Checked 0 entities/);
  assert.match(repo.check(0, "--all"), /Checked 0 entities/);
  assert.match(repo.check(1, outside), /Specify Markdown files under content/);

  const base = repo.commit();
  repo.write(outside, invalid + "\nІнший виклад.\n");
  repo.git("add", "--", outside);
  const head = repo.commit();
  assert.match(repo.check(0, "--range", base, head), /Checked 0 entities/);

  repo.git("mv", "--", outside, article);
  assert.match(
    repo.check(1, "--staged"),
    /Приклад \[1\]\.md:5 .*Unrecognized H2/,
  );
  repo.commit();
  repo.git("mv", "--", article, outside);
  assert.match(repo.check(0, "--staged"), /Checked 0 entities/);
});

test("does not open files reached through a directory symlink outside content/", (t) => {
  const repo = repository(t);
  repo.linkDirectory("content/linked", "notes");
  repo.write("notes/outside.md", invalid);
  assert.match(repo.check(0, "--all"), /Checked 0 entities/);
  assert.match(repo.check(0, "--changed"), /Checked 0 entities/);
  assert.match(
    repo.check(1, "content/linked/outside.md"),
    /Path resolves outside content/,
  );
});
