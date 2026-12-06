import assert from "node:assert/strict";
import test from "node:test";
import { footnoteTarget } from "./footnotePreview";

const page = "https://example.org/settlement/murafa?edition=1";
const listItem = (path: string) => ({
  matches: (selector: string) => selector.split(", ").includes(path),
});
const footnote = listItem(
  "section[data-footnotes] > details.footnote-disclosure > ol > li",
);
const other = { matches: () => false };
const targets = new Map([
  ["user-content-fn-архів", footnote],
  ["embed--user-content-fn-архів", { ...footnote }],
  ["note-with-%", listItem("section[data-footnotes] > ol > li")],
  ["unrelated-id", other],
]);

function reference(href: string, id = "reference"): HTMLAnchorElement {
  return {
    id,
    href: new URL(href, page).href,
    ownerDocument: {
      URL: page,
      getElementById: (key: string) => targets.get(key),
    },
  } as unknown as HTMLAnchorElement;
}

test("resolves repeated and encoded references from the rendered href", () => {
  const href = "#user-content-fn-" + encodeURIComponent("архів");
  assert.equal(footnoteTarget(reference(href, "first")), footnote);
  assert.equal(footnoteTarget(reference(href, "second")), footnote);
  assert.equal(
    footnoteTarget(reference("#note-with-%")),
    targets.get("note-with-%"),
  );
});

test("resolves a scoped transclusion reference independently of the host footnote", () => {
  assert.equal(
    footnoteTarget(reference("#embed--user-content-fn-архів")),
    targets.get("embed--user-content-fn-архів"),
  );
});

test("leaves missing, unrelated and non-local targets to normal navigation", () => {
  for (const href of [
    "#missing",
    "#unrelated-id",
    "./dzhuryn#user-content-fn-архів",
    "?edition=2#user-content-fn-архів",
    "https://elsewhere.test/settlement/murafa?edition=1#user-content-fn-архів",
    page,
  ]) {
    assert.equal(footnoteTarget(reference(href)), null, href);
  }
});
