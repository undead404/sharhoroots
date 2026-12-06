import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { validateNewTask } from "./new-task-validation";

const taskPath = "tasks/research-murafa-boundaries.md";
const articlePath = "content/settlement/Murafa.md";
const frontmatter = [
  "title: Якими були межі Мурафи?",
  "type: ResearchTask",
  "status: queued",
  "created: 2024-02-29",
  "article_value: normal",
  "targets: []",
].join("\n");

async function fixture(t: TestContext) {
  const root = await mkdtemp(path.join(tmpdir(), "new-task-validation-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "tasks"));
  return root;
}

async function check(root: string, fields: string) {
  await writeFile(path.join(root, taskPath), `---\n${fields}\n---\n`);
  return validateNewTask(root, taskPath);
}

test("accepts an empty target list or a list of existing articles", async (t) => {
  const root = await fixture(t);
  await mkdir(path.join(root, "content/settlement"), { recursive: true });
  await writeFile(path.join(root, articlePath), "# Мурафа\n");

  assert.deepEqual(await check(root, frontmatter), []);
  assert.deepEqual(
    await check(
      root,
      frontmatter.replace("targets: []", `targets:\n  - ${articlePath}`),
    ),
    [],
  );
});

test("requires every field and validates the new-task values", async (t) => {
  const root = await fixture(t);
  for (const line of frontmatter.split("\n")) {
    const [field] = line.split(":");
    const errors = await check(root, frontmatter.replace(line, ""));
    assert.match(errors.join("\n"), new RegExp(`^${field}:`, "m"));
  }

  const errors = await check(
    root,
    [
      'title: " "',
      "type: Article",
      "status: deferred",
      "created: 2025-02-29",
      "article_value: urgent",
      `targets: ${articlePath}`,
      "not_before: 2026-12-07T09:00:00+02:00",
      "retry_ready: true",
      "target: typo",
    ].join("\n"),
  );
  for (const field of [
    "title",
    "type",
    "status",
    "created",
    "article_value",
    "targets",
  ]) {
    assert.match(errors.join("\n"), new RegExp(`^${field}:`, "m"));
  }
  assert.match(errors.join("\n"), /not_before.*retry_ready.*target/);
});

test("reports invalid, duplicate, and missing target paths", async (t) => {
  const root = await fixture(t);
  const withTargets = (...targets: string[]) =>
    frontmatter.replace(
      "targets: []",
      `targets:\n  - ${targets.join("\n  - ")}`,
    );

  assert.match(
    (await check(root, withTargets("content/../tasks/old.md")))[0],
    /^targets\.0:/,
  );
  assert.match(
    (await check(root, withTargets(articlePath, articlePath)))[0],
    /^targets\.1: Duplicate target/,
  );
  assert.match(
    (await check(root, withTargets(articlePath)))[0],
    /^targets\.0: Markdown file does not exist/,
  );
});

test("rejects duplicate YAML keys and filenames outside the task convention", async (t) => {
  const root = await fixture(t);
  assert.match(
    (await check(root, `${frontmatter}\narticle_value: high`))[0],
    /^frontmatter:.*duplicat/i,
  );
  assert.match(
    (await validateNewTask(root, "tasks/TEMPLATE.md"))[0],
    /^filename:/,
  );
});
