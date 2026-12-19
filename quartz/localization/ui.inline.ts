import { searchLabels, tagLabel } from "./uk";

let pendingSearch:
  | { button: HTMLButtonElement; search: Element; open: () => void }
  | undefined;

function cancelPendingSearch() {
  if (!pendingSearch) return;
  pendingSearch.button.removeAttribute("aria-busy");
  pendingSearch.button.removeAttribute("aria-description");
  pendingSearch = undefined;
}

// The search plugin creates tag suggestions when it wires the button after indexing.
function searchIsReady(search: Element) {
  return search.querySelector(".tag-suggestions") !== null;
}

function queueSearch(button: HTMLButtonElement | null, open: () => void) {
  const search = button?.closest(".search");
  if (!button || !search || searchIsReady(search)) return false;

  if (pendingSearch?.button !== button) cancelPendingSearch();
  pendingSearch = { button, search, open };
  button.setAttribute("aria-busy", "true");
  button.setAttribute(
    "aria-description",
    document.documentElement.lang === "uk"
      ? "Завантаження пошуку"
      : "Loading search",
  );
  return true;
}

function localizeSearch(search: Element) {
  // Translate dynamic messages and tag labels while preserving their query tokens.
  for (const element of search.querySelectorAll(
    "[aria-label], [placeholder]",
  )) {
    for (const attribute of ["aria-label", "placeholder"]) {
      const value = element.getAttribute(attribute);
      if (value && searchLabels[value])
        element.setAttribute(attribute, searchLabels[value]);
    }
  }
  for (const element of search.querySelectorAll(".no-match h3, .no-match p")) {
    const value = element.textContent ?? "";
    if (searchLabels[value]) element.textContent = searchLabels[value];
  }
  for (const element of search.querySelectorAll(
    ".tag-suggestion-item[data-tag]",
  )) {
    const label = `#${tagLabel(element.getAttribute("data-tag")!)}`;
    if (element.textContent !== label) element.textContent = label;
  }
  for (const element of search.querySelectorAll(".result-card .tags p")) {
    const value = element.textContent ?? "";
    const label = value.startsWith("#")
      ? `#${tagLabel(value.slice(1))}`
      : value;
    if (value !== label) element.textContent = label;
  }
}

let observers: MutationObserver[] = [];
function install() {
  for (const observer of observers) observer.disconnect();
  observers = [];
  if (pendingSearch && !pendingSearch.button.isConnected) cancelPendingSearch();
  for (const search of document.querySelectorAll(".search")) {
    const updateSearch = () => {
      if (document.documentElement.lang === "uk") localizeSearch(search);
      if (pendingSearch?.search === search && searchIsReady(search)) {
        const { open } = pendingSearch;
        cancelPendingSearch();
        open();
      }
    };
    updateSearch();
    const observer = new MutationObserver(updateSearch);
    observer.observe(search, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-label", "placeholder"],
    });
    observers.push(observer);
  }
}

document.addEventListener(
  "click",
  (event) => {
    const button =
      event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("button.search-button")
        : null;
    if (button && queueSearch(button, () => button.click())) {
      event.preventDefault();
      event.stopPropagation();
    }
  },
  true,
);

document.addEventListener(
  "keydown",
  (event) => {
    const { key, ctrlKey, metaKey, shiftKey } = event;
    if (key === "Escape") cancelPendingSearch();
    if (!(ctrlKey || metaKey) || key.toLowerCase() !== "k") return;

    const button = document.querySelector<HTMLButtonElement>(
      ".search > button.search-button",
    );
    if (
      queueSearch(button, () => {
        document.dispatchEvent(
          new KeyboardEvent("keydown", {
            key: "k",
            ctrlKey,
            metaKey,
            shiftKey,
          }),
        );
      })
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true,
);

document.addEventListener("prenav", cancelPendingSearch);
document.addEventListener("nav", install);
document.addEventListener("render", install);
install();
