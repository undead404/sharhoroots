export const footnoteReference = "a[data-footnote-ref][href]";

/** The rendered href already contains any ID scoping applied to transclusions. */
export function footnoteTarget(
  reference: HTMLAnchorElement,
): HTMLLIElement | null {
  const doc = reference.ownerDocument;
  let url: URL;
  try {
    url = new URL(reference.href);
  } catch {
    return null;
  }
  const current = new URL(doc.URL);
  if (
    !url.hash ||
    url.origin !== current.origin ||
    url.pathname !== current.pathname ||
    url.search !== current.search
  )
    return null;

  let id = url.hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // A literal percent sign can also be part of an HTML ID.
  }
  const target = doc.getElementById(id);
  return target?.matches(
    "section[data-footnotes] > ol > li, section[data-footnotes] > details.footnote-disclosure > ol > li",
  )
    ? (target as HTMLLIElement)
    : null;
}

const idReferences = [
  "aria-activedescendant",
  "aria-controls",
  "aria-describedby",
  "aria-details",
  "aria-errormessage",
  "aria-flowto",
  "aria-labelledby",
  "aria-owns",
  "for",
  "form",
  "headers",
  "list",
  "popovertarget",
];

export function cloneFootnoteContent(
  source: HTMLLIElement,
  nextId: () => string,
): HTMLLIElement {
  const copy = source.cloneNode(true) as HTMLLIElement;
  copy
    .querySelectorAll("[data-footnote-backref]")
    .forEach((link) => link.remove());

  const ids = new Map<string, string>();
  for (const element of [copy, ...copy.querySelectorAll("[id]")]) {
    if (!element.id) continue;
    const original = element.id;
    element.id = nextId();
    if (!ids.has(original)) ids.set(original, element.id);
  }
  if (!ids.size) return copy;

  // Preserve links to the original document, and keep label and SVG references
  // within the copy where their target was copied too.
  const scoped = (id: string) => ids.get(id) ?? id;
  for (const element of [copy, ...copy.querySelectorAll("*")]) {
    for (const name of idReferences) {
      const value = element.getAttribute(name);
      if (value) element.setAttribute(name, value.replace(/\S+/g, scoped));
    }
    if (element.namespaceURI !== "http://www.w3.org/2000/svg") continue;
    for (const attribute of element.attributes) {
      if (attribute.localName === "href" && element.localName !== "a") {
        if (attribute.value.startsWith("#"))
          attribute.value = "#" + scoped(attribute.value.slice(1));
      } else if (attribute.localName !== "href") {
        attribute.value = attribute.value.replace(
          /url\(\s*(['"]?)#([^)'"]+)\1\s*\)/g,
          (_, quote: string, id: string) =>
            `url(${quote}#${scoped(id.trim())}${quote})`,
        );
      }
    }
  }
  return copy;
}
