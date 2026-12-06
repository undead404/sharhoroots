// Older browsers cannot reveal closed details with the print stylesheet alone.
if (!CSS.supports("selector(::details-content)")) {
  window.addEventListener("beforeprint", () => {
    for (const disclosure of document.querySelectorAll<HTMLDetailsElement>(
      "details.footnote-disclosure:not([open])",
    )) {
      disclosure.dataset.openForPrint = "";
      disclosure.open = true;
    }
  });

  window.addEventListener("afterprint", () => {
    for (const disclosure of document.querySelectorAll<HTMLDetailsElement>(
      "details.footnote-disclosure[data-open-for-print]",
    )) {
      disclosure.open = false;
      delete disclosure.dataset.openForPrint;
    }
  });
}
