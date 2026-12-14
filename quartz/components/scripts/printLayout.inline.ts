const archiveSections = new Set([
  "переписи-та-ревізії",
  "дотичні-фонди",
  "дотичні-справи",
]);
const sectionStart = "h2, section[data-footnotes]";
const movedSections: { marker: Comment; blocks: Element[] }[] = [];

window.addEventListener("beforeprint", () => {
  if (movedSections.length > 0) return;

  const article = document.querySelector(
    'body[data-slug^="settlement/"] .center > article > .markdown-rendered',
  );
  if (!article) return;

  const blocks = Array.from(article.children);
  const history = blocks.findIndex((block) => block.matches("h2#історія"));
  if (history < 0) return;

  const afterHistory =
    blocks.slice(history + 1).find((block) => block.matches(sectionStart)) ??
    null;

  // Move complete archival sections, leaving markers to restore the web layout.
  for (let start = 0; start < history; start++) {
    const heading = blocks[start];
    if (!heading.matches("h2") || !archiveSections.has(heading.id)) continue;

    let end = start + 1;
    while (end < history && !blocks[end].matches(sectionStart)) end++;

    const section = blocks.slice(start, end);
    const marker = document.createComment("Original archive section position");
    heading.before(marker);
    const fragment = document.createDocumentFragment();
    fragment.append(...section);
    article.insertBefore(fragment, afterHistory);
    movedSections.push({ marker, blocks: section });
    start = end - 1;
  }
});

window.addEventListener("afterprint", () => {
  for (const { marker, blocks } of movedSections) marker.replaceWith(...blocks);
  movedSections.length = 0;
});
