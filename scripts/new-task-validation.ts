import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { JSON_SCHEMA, load } from "js-yaml";
import { z } from "zod";

const targetPath = z
  .string()
  .refine(
    (value) =>
      value.startsWith("content/") &&
      value.endsWith(".md") &&
      !/[\\\0\r\n]/.test(value) &&
      path.posix.normalize(value) === value,
    { message: "Expected a repository-relative Markdown path under content/" },
  );

const newTaskSchema = z.strictObject({
  title: z.string().trim().min(1),
  type: z.literal("ResearchTask"),
  status: z.literal("queued"),
  created: z.iso.date(),
  article_value: z.enum(["high", "normal", "low"]),
  targets: z.array(targetPath).superRefine((targets, ctx) => {
    const seen = new Set<string>();
    for (const [index, target] of targets.entries()) {
      if (seen.has(target)) {
        ctx.addIssue({
          code: "custom",
          path: [index],
          message: "Duplicate target",
        });
      }
      seen.add(target);
    }
  }),
});

export async function validateNewTask(
  root: string,
  filePath: string,
): Promise<string[]> {
  const absolutePath = path.resolve(root, filePath);
  const relativePath = path
    .relative(root, absolutePath)
    .split(path.sep)
    .join("/");
  if (!/^tasks\/research-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(relativePath)) {
    return ["filename: Expected tasks/research-<name>.md in kebab case"];
  }

  const contents = await readFile(absolutePath, "utf8");
  const frontmatter = contents.match(
    /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/,
  );
  if (!frontmatter)
    return ["frontmatter: Missing or unclosed YAML frontmatter"];

  let raw: unknown;
  try {
    raw = load(frontmatter[1], { schema: JSON_SCHEMA });
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    return [`frontmatter: ${error.message}`];
  }

  const parsed = newTaskSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues.map(
      ({ path, message }) => `${path.join(".") || "frontmatter"}: ${message}`,
    );
  }

  const errors: string[] = [];
  for (const [index, target] of parsed.data.targets.entries()) {
    const info = await stat(path.join(root, target)).catch(
      (error: NodeJS.ErrnoException) => {
        if (error.code === "ENOENT" || error.code === "ENOTDIR")
          return undefined;
        throw error;
      },
    );
    if (!info?.isFile()) {
      errors.push(`targets.${index}: Markdown file does not exist: ${target}`);
    }
  }
  return errors;
}
