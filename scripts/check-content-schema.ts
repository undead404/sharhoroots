import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync, readlinkSync, realpathSync } from "node:fs";
import path from "node:path";
import { globbySync } from "globby";
import { validateContentSchema } from "./content-schema-validation";

const usage = `Usage: npm run lint:content-schema -- [--changed | --staged | --range BASE HEAD | --all | FILE...]`;
const contentDirectory = "content/";

function git(args: string[], cwd: string): string {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function linesFromGit(output: string): string[] {
  return output.split("\0").slice(0, -1);
}

function changes(cwd: string, revisions: string[]): string[] {
  return linesFromGit(
    git(
      [
        "diff",
        "--name-only",
        "-z",
        "--find-renames",
        "--diff-filter=ACMRT",
        ...revisions,
        "--",
        contentDirectory,
      ],
      cwd,
    ),
  );
}

function isContentMarkdown(file: string): boolean {
  return file.startsWith(contentDirectory) && file.endsWith(".md");
}

function relativePath(cwd: string, file: string): string {
  return path.relative(cwd, file).split(path.sep).join("/");
}

function headRevision(cwd: string): string | undefined {
  try {
    return git(["rev-parse", "--verify", "--quiet", "HEAD"], cwd).trim();
  } catch (error) {
    if ((error as { status?: number }).status === 1) return undefined;
    throw error;
  }
}

function workingFile(
  file: string,
  cwd: string,
  explicit: boolean,
): string | undefined {
  const filename = path.join(cwd, file);
  const stat = lstatSync(filename, { throwIfNoEntry: explicit });
  if (!stat?.isFile() && !stat?.isSymbolicLink()) {
    if (explicit) throw new Error(`Expected a Markdown file at ${file}.`);
    return;
  }
  const resolved = path.join(
    realpathSync(path.dirname(filename)),
    path.basename(filename),
  );
  if (!isContentMarkdown(relativePath(cwd, resolved))) {
    if (explicit) throw new Error(`Path resolves outside content/: ${file}.`);
    return;
  }
  if (stat.isSymbolicLink()) return readlinkSync(resolved, "utf8");
  return readFileSync(resolved, "utf8");
}

function run(args: string[]) {
  if (args.length === 1 && args[0] === "--help") {
    console.log(usage);
    return;
  }
  const mode = args[0] ?? "--changed";
  const explicit = !mode.startsWith("-");
  if (!explicit) {
    const validArguments =
      mode === "--range"
        ? args.length === 3
        : ["--changed", "--staged", "--all"].includes(mode) && args.length <= 1;
    if (!validArguments) throw new Error(usage);
  }

  const cwd = realpathSync(
    git(["rev-parse", "--show-toplevel"], process.cwd()).trimEnd(),
  );
  let files: string[];
  let readCurrent: (file: string) => string | undefined;

  if (mode === "--range") {
    const resolveTree = (ref: string) =>
      git(
        ["rev-parse", "--verify", "--end-of-options", `${ref}^{tree}`],
        cwd,
      ).trim();
    const base = resolveTree(args[1]);
    const head = resolveTree(args[2]);
    files = changes(cwd, [base, head]);
    readCurrent = (file) => git(["show", `${head}:${file}`], cwd);
  } else {
    readCurrent = (file) => workingFile(file, cwd, explicit);
    if (mode === "--staged") {
      files = changes(cwd, ["--cached"]);
      readCurrent = (file) => git(["show", `:0:${file}`], cwd);
    } else if (mode === "--all") {
      const directory = lstatSync(path.join(cwd, "content"), {
        throwIfNoEntry: false,
      });
      files = directory?.isDirectory()
        ? globbySync("content/**/*.md", {
            cwd,
            dot: true,
            followSymbolicLinks: false,
          })
        : [];
    } else if (explicit) {
      files = args.map((file) => relativePath(cwd, path.resolve(file)));
      if (!files.every(isContentMarkdown)) {
        throw new Error("Specify Markdown files under content/.");
      }
    } else {
      const head = headRevision(cwd);
      const staged = changes(cwd, ["--cached"]);
      const working = changes(cwd, head ? [head] : []);
      const untracked = linesFromGit(
        git(
          [
            "ls-files",
            "--others",
            "--exclude-standard",
            "-z",
            "--",
            contentDirectory,
          ],
          cwd,
        ),
      );
      files = [...staged, ...working, ...untracked];
    }
  }

  let checked = 0;
  let invalidFiles = 0;
  const errors: string[] = [];
  for (const file of [...new Set(files.filter(isContentMarkdown))].sort()) {
    const contents = readCurrent(file);
    if (contents === undefined) continue;
    const result = validateContentSchema(file, contents);
    if (result.directory) checked++;
    if (result.errors.length) invalidFiles++;
    errors.push(...result.errors);
  }

  console.log(`Checked ${checked} files with registered editorial schemas.`);
  if (errors.length) {
    console.error(errors.join("\n"));
    console.error(
      `${errors.length} structural violations in ${invalidFiles} files.`,
    );
    process.exitCode = 1;
  }
}

try {
  run(process.argv.slice(2));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
