import { GitHubFlavoredMarkdown } from "@quartz-community/github-flavored-markdown";
import { ObsidianFlavoredMarkdown } from "@quartz-community/obsidian-flavored-markdown";
import type { BuildCtx } from "@quartz-community/types";
import type { RootContent } from "hast";
import { fromHtml } from "hast-util-from-html";
import type { Heading, Nodes, Root } from "mdast";
import remarkFrontmatter from "remark-frontmatter";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { contentSchemas, type ContentSchema } from "./content-schemas";

// Only parse authored Markdown. These syntax plugins can be initialized without a
// site context. Their rendering transforms are never run.
const syntaxContext = {} as BuildCtx;
const parser = unified()
  .use(remarkParse)
  .use(remarkFrontmatter)
  .use(
    GitHubFlavoredMarkdown({ enableSmartyPants: false }).markdownPlugins!(
      syntaxContext,
    ),
  )
  .use(
    ObsidianFlavoredMarkdown({
      preset: "strict",
      strictLineBreaks: true,
      blockWrappers: false,
    }).markdownPlugins!(syntaxContext),
  )
  .freeze();

// The Quartz plugin bundles Obsidian's AST extensions without exporting their types.
type MarkdownNode =
  | Nodes
  | { type: "comment" | "inlineMath" | "tag"; value: string }
  | { type: "wikilink"; value: string; alias: string };

function htmlText(node: RootContent): string {
  if (node.type === "text") return node.value;
  return node.type === "element" ? node.children.map(htmlText).join("") : "";
}

const mediaElements = new Set([
  "img",
  "svg",
  "audio",
  "video",
  "iframe",
  "object",
  "embed",
]);

function hasHtmlContent(node: RootContent): boolean {
  if (node.type === "text") return node.value.trim().length > 0;
  if (node.type !== "element") return false;
  return mediaElements.has(node.tagName) || node.children.some(hasHtmlContent);
}

function headingText(node: MarkdownNode): string {
  switch (node.type) {
    case "text":
    case "inlineCode":
    case "inlineMath":
    case "tag":
      return node.value;
    case "image":
    case "imageReference":
      return node.alt ?? "";
    case "wikilink":
      return node.alias || node.value;
    case "break":
      return "\n";
    case "html":
      return fromHtml(node.value, { fragment: true })
        .children.map(htmlText)
        .join("");
    case "comment":
      return "";
    default:
      return "children" in node ? node.children.map(headingText).join("") : "";
  }
}

function hasContent(node: MarkdownNode): boolean {
  switch (node.type) {
    case "comment":
    case "definition":
    case "footnoteDefinition":
    case "footnoteReference":
    case "heading":
    case "thematicBreak":
    case "yaml":
      return false;
    case "html":
      return fromHtml(node.value, { fragment: true }).children.some(
        hasHtmlContent,
      );
    case "image":
    case "imageReference":
      return true;
    default:
      if ("children" in node) return node.children.some(hasContent);
      return "value" in node && node.value.trim().length > 0;
  }
}

// Quotes and lists can contain real Markdown headings. Comment and footnote
// subtrees do not participate in the article's heading hierarchy.
function* articleBlocks(nodes: readonly Nodes[]): Generator<Nodes> {
  for (const node of nodes) {
    if (
      node.type === "blockquote" ||
      node.type === "list" ||
      node.type === "listItem"
    ) {
      yield* articleBlocks(node.children);
    } else {
      yield node;
    }
  }
}

function validateSections(
  tree: Root,
  { sections: order, requiredSections = [] }: ContentSchema,
) {
  const errors: { line?: number; message: string }[] = [];
  const orderLabel = order.map((heading) => `«${heading}»`).join(" → ");
  const seen = new Set<string>();
  let lastOrderedIndex = -1;
  let section:
    | { heading: Heading; name: string; hasContent: boolean }
    | undefined;
  let previousDepth = 2;
  const report = (heading: Heading, message: string) =>
    errors.push({ line: heading.position?.start.line, message });
  const finishSection = () => {
    if (section && !section.hasContent) {
      const guidance = requiredSections.includes(section.name)
        ? "Add content to this required section."
        : "Add content or omit the section.";
      report(section.heading, `Empty section «${section.name}». ${guidance}`);
    }
  };

  for (const node of articleBlocks(tree.children)) {
    if (node.type !== "heading") {
      if (section && !section.hasContent) section.hasContent = hasContent(node);
      continue;
    }
    if (node.depth === 1) {
      finishSection();
      section = undefined;
      continue;
    }
    const name = headingText(node).trim();
    const forbidden = name === "Примітки";
    if (forbidden) {
      report(
        node,
        `Authored heading «${name}» is prohibited. Use the generated footnote section for notes.`,
      );
    }
    if (node.depth > 2) {
      if (!section) {
        report(
          node,
          `H${node.depth} heading «${name}» must be inside an H2 section.`,
        );
      } else if (node.depth > previousDepth + 1) {
        report(
          node,
          `H${node.depth} heading «${name}» skips a heading level. Use H${previousDepth + 1} or add its parent heading.`,
        );
      }
      previousDepth = node.depth;
      continue;
    }

    finishSection();
    section = { heading: node, name, hasContent: false };
    previousDepth = 2;

    const index = order.indexOf(name);
    if (index < 0 && !forbidden) {
      report(
        node,
        `Unrecognized H2 heading «${name}». Use an allowed section in this order: ${orderLabel}.`,
      );
    }
    if (seen.has(name)) {
      report(node, `Duplicate H2 heading «${name}». Combine the two sections.`);
    }
    seen.add(name);
    if (index >= 0 && index < lastOrderedIndex) {
      report(
        node,
        `Section «${name}» is out of order. It must precede «${order[lastOrderedIndex]}». Expected order: ${orderLabel}.`,
      );
    }
    lastOrderedIndex = Math.max(lastOrderedIndex, index);
  }
  finishSection();

  for (const heading of requiredSections) {
    if (!seen.has(heading)) {
      errors.push({ message: `Missing required H2 section «${heading}».` });
    }
  }
  return errors;
}

export function validateContentSchema(
  // The CLI supplies a repository-relative path with forward slashes.
  file: string,
  contents: string,
): { directory?: string; errors: string[] } {
  // The registrar directory's landing page describes the collection as a whole.
  if (file === "content/registrar/index.md") return { errors: [] };

  const [root, directory, ...rest] = file.split("/");
  if (root !== "content" || rest.length === 0 || !file.endsWith(".md")) {
    return { errors: [] };
  }
  const schema = contentSchemas.get(directory);
  if (!schema) return { errors: [] };

  return {
    directory,
    errors: validateSections(parser.parse(contents), schema).map(
      ({ line, message }) =>
        `${file}${line === undefined ? "" : `:${line}`} [${directory}] ${message}`,
    ),
  };
}
