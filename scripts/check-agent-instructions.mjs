import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import matter from "gray-matter";
import yaml from "js-yaml";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit } from "unist-util-visit";

const files = execFileSync(
  "git",
  [
    "ls-files",
    "--cached",
    "--others",
    "--exclude-standard",
    "-z",
    "--",
    "AGENTS.md",
    "NYSH.md",
    "QUARTZ.md",
    ".agents",
    ".opencode",
  ],
  { encoding: "utf8" },
);
const existing = [...new Set(files.split("\0").filter(Boolean))].filter(
  existsSync,
);
const markdown = existing.filter((file) => file.endsWith(".md"));
const parser = unified().use(remarkParse);
const errors = [];

if (existing.includes(".agents/skills/.nysh-skills.json")) {
  errors.push(
    ".agents/skills/.nysh-skills.json: install Nysh skills at user scope (see NYSH.md)",
  );
}

for (const file of markdown) {
  const source = readFileSync(file, "utf8");
  visit(parser.parse(source), ["link", "image", "definition"], (node) => {
    const target = node.url.split(/[?#]/u, 1)[0];
    if (!target || /^(?:[a-z][\w+.-]*:|\/)/iu.test(target)) return;

    try {
      if (existsSync(resolve(dirname(file), decodeURIComponent(target))))
        return;
    } catch (error) {
      if (!(error instanceof URIError)) throw error;
    }
    errors.push(
      `${file}:${node.position.start.line}: unresolved relative link ${target}`,
    );
  });

  if (!/^\.agents\/skills\/[^/]+\/SKILL\.md$/u.test(file)) continue;

  const directory = dirname(file);
  const { data } = matter(source);
  if (data.name !== basename(directory)) {
    errors.push(`${file}: skill name must match its directory`);
  }

  const config = join(directory, "agents/openai.yaml");
  const codex = existsSync(config)
    ? yaml.load(readFileSync(config, "utf8"))
    : undefined;
  const openCodeExplicit = data.metadata?.["opencode/autoinvoke"] === "false";
  const codexExplicit = codex?.policy?.allow_implicit_invocation === false;
  if (openCodeExplicit !== codexExplicit) {
    errors.push(
      `${file}: explicit-only invocation must be configured for Codex and OpenCode`,
    );
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log(
    `Agent instructions verified across ${markdown.length} Markdown files.`,
  );
}
