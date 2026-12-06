import { GitHubFlavoredMarkdown } from "@quartz-community/github-flavored-markdown";
import { ObsidianFlavoredMarkdown } from "@quartz-community/obsidian-flavored-markdown";
import type { BuildCtx } from "@quartz-community/types";
import type { RootContent } from "hast";
import { fromHtml } from "hast-util-from-html";
import { YAMLException } from "js-yaml";
import type { Heading, Nodes, Root } from "mdast";
import remarkFrontmatter from "remark-frontmatter";
import remarkParse from "remark-parse";
import { unified } from "unified";
import {
  contentSchemas,
  type ContentSchema,
  type SchemaViolation,
} from "./content-schemas";
import {
  isContentEntityType,
  parseContentYaml,
  type ContentEntityType,
} from "./frontmatter-validation";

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

function resolveType(
  tree: Root,
): { type: ContentEntityType } | SchemaViolation {
  const frontmatter = tree.children[0];
  if (frontmatter?.type !== "yaml") {
    return {
      line: 1,
      message: "Add a closed YAML frontmatter block with a supported type.",
    };
  }

  const line = frontmatter.position?.start.line ?? 1;
  try {
    const data = parseContentYaml(frontmatter.value);
    const type =
      data && typeof data === "object" && "type" in data
        ? data.type
        : undefined;
    if (isContentEntityType(type)) return { type };
    return {
      line,
      message: "Set the frontmatter type to a supported Schema.org type.",
    };
  } catch (error) {
    if (!(error instanceof YAMLException)) throw error;
    return {
      line: error.mark ? line + 1 + error.mark.line : line,
      message: `Fix malformed YAML frontmatter (${error.reason}).`,
    };
  }
}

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
  schema: ContentSchema,
): SchemaViolation[] {
  const errors: SchemaViolation[] = [];
  const order = schema.sections.map(({ heading }) => heading);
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
    if (schema.requireSectionContent && section && !section.hasContent) {
      report(
        section.heading,
        `Empty section «${section.name}». Add content or omit the section.`,
      );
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
    const forbidden = schema.forbiddenHeadings?.includes(name);
    if (forbidden) {
      report(
        node,
        `Authored heading «${name}» is prohibited. Use the generated footnote section for notes.`,
      );
    }
    if (node.depth > 2) {
      if (schema.enforceHeadingHierarchy && !section) {
        report(
          node,
          `H${node.depth} heading «${name}» must be inside an H2 section.`,
        );
      } else if (
        schema.enforceHeadingHierarchy &&
        node.depth > previousDepth + 1
      ) {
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
    if (index < 0 && !schema.allowOtherSections && !forbidden) {
      report(
        node,
        `Unrecognized H2 heading «${name}». Use an allowed section in this order: ${orderLabel}.`,
      );
    }
    if (schema.uniqueSections && seen.has(name)) {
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

  for (const { heading, required } of schema.sections) {
    if (required && !seen.has(heading)) {
      errors.push({ message: `Missing required H2 section «${heading}».` });
    }
  }
  errors.push(...(schema.validate?.(tree) ?? []));
  return errors;
}

export function validateContentSchema(
  file: string,
  contents: string,
  previousContents: () => Iterable<string> = () => [],
): { type?: ContentEntityType; errors: string[]; unresolved?: string } {
  const tree = parser.parse(contents);
  const current = resolveType(tree);
  const result = (type: ContentEntityType, violations: SchemaViolation[]) => ({
    type,
    errors: violations.map(
      ({ line, message }) =>
        `${file}${line === undefined ? "" : `:${line}`} [${type}] ${message}`,
    ),
  });

  if ("type" in current) {
    const schema = contentSchemas[current.type];
    return schema
      ? result(current.type, validateSections(tree, schema))
      : { errors: [] };
  }

  let knownPreviousType = false;
  for (const previous of previousContents()) {
    const prior = resolveType(parser.parse(previous));
    if (!("type" in prior)) continue;
    knownPreviousType = true;
    if (contentSchemas[prior.type]) {
      return result(prior.type, [
        {
          ...current,
          message: `Cannot resolve the type of this previously registered entity. ${current.message}`,
        },
      ]);
    }
  }

  // A deletion plus an unreadable addition may be a rename Git could not match.
  return knownPreviousType
    ? { errors: [] }
    : {
        errors: [],
        unresolved: `${file}:${current.line ?? 1} [Unresolved type] ${current.message}`,
      };
}
