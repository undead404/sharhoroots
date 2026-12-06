import type { Element, Root } from "hast";
import { visit } from "unist-util-visit";

export function collapseFootnotes(tree: Root): void {
  visit(tree, "element", (section) => {
    if (
      section.tagName !== "section" ||
      section.properties.dataFootnotes === undefined
    )
      return;

    const heading = section.children.find(
      (node): node is Element =>
        node.type === "element" && node.tagName === "h2",
    );
    const label = heading?.children[0];
    const list = section.children.find(
      (node): node is Element =>
        node.type === "element" && node.tagName === "ol",
    );
    const count = list?.children.filter(
      (node) => node.type === "element" && node.tagName === "li",
    ).length;
    if (!heading || label?.type !== "text" || !count) return;

    // Keep the heading outside the summary so it remains a heading in accessibility trees.
    section.children = [
      heading,
      {
        type: "element",
        tagName: "details",
        properties: { className: ["footnote-disclosure"] },
        children: [
          {
            type: "element",
            tagName: "summary",
            properties: {},
            children: [
              { type: "text", value: label.value },
              {
                type: "element",
                tagName: "span",
                properties: { className: ["footnote-count"] },
                children: [{ type: "text", value: ` (${count})` }],
              },
            ],
          },
          ...section.children.filter((node) => node !== heading),
        ],
      },
    ];
  });
}
