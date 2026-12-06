import {
  autoUpdate,
  computePosition,
  flip,
  offset,
  shift,
  size,
} from "@floating-ui/dom";
import {
  cloneFootnoteContent,
  footnoteReference,
  footnoteTarget,
} from "./footnotePreview";

const hoverDelay = 250;
const dismissDelay = 300;
const viewportPadding = 12;

type Preview = {
  reference: HTMLAnchorElement;
  panel: HTMLElement;
  pinned: boolean;
  stopPositioning: () => void;
};

let active: Preview | undefined;
let hoverTimer: ReturnType<typeof setTimeout> | undefined;
let dismissTimer: ReturnType<typeof setTimeout> | undefined;
let pointerDownInPanel = false;
let id = 0;

function nextId(): string {
  let candidate: string;
  do candidate = `sharhoroots-footnote-preview-${++id}`;
  while (document.getElementById(candidate));
  return candidate;
}

function close(restoreFocus = false) {
  clearTimeout(dismissTimer);
  const preview = active;
  if (!preview) return;
  active = undefined;
  preview.stopPositioning();
  preview.reference.setAttribute("aria-expanded", "false");
  preview.reference.removeAttribute("aria-controls");
  preview.panel.remove();
  if (restoreFocus) preview.reference.focus({ preventScroll: true });
}

function open(reference: HTMLAnchorElement, pinned: boolean): boolean {
  const source = footnoteTarget(reference);
  if (!source) return false;
  close();

  const panel = document.createElement("div");
  panel.id = nextId();
  panel.className = "footnote-preview markdown-rendered";
  panel.setAttribute("popover", "manual");
  panel.setAttribute("role", "dialog");
  const label = document.documentElement.lang.startsWith("uk")
    ? "Примітка"
    : "Footnote";
  panel.setAttribute("aria-label", `${label} ${reference.textContent.trim()}`);
  panel.tabIndex = -1;
  panel.style.opacity = "0";
  // Copy the note's contents, while keeping its list item ID scoped if the contents refer to it.
  const copy = cloneFootnoteContent(source, nextId);
  const content = document.createElement("div");
  content.id = copy.id;
  content.append(...copy.childNodes);
  panel.append(content);
  document.body.append(panel);
  try {
    panel.showPopover({ source: reference });
  } catch {
    panel.remove();
    return false;
  }
  if (!panel.matches(":popover-open")) {
    panel.remove();
    return false;
  }

  const stopPositioning = autoUpdate(reference, panel, () => {
    void computePosition(reference, panel, {
      strategy: "fixed",
      placement: "bottom-start",
      middleware: [
        offset(6),
        flip({ padding: viewportPadding }),
        shift(() => {
          const rect = reference.getBoundingClientRect();
          const viewport = window.visualViewport;
          const top = viewport?.offsetTop ?? 0;
          const bottom = top + (viewport?.height ?? window.innerHeight);
          return {
            padding: viewportPadding,
            // Use the vertical space on one side of the reference while it is in view.
            crossAxis: rect.bottom <= top || rect.top >= bottom,
          };
        }),
        size({
          padding: viewportPadding,
          apply({ availableWidth, availableHeight }) {
            panel.style.setProperty(
              "--footnote-space-x",
              `${Math.max(0, availableWidth)}px`,
            );
            panel.style.setProperty(
              "--footnote-space-y",
              `${Math.max(0, availableHeight)}px`,
            );
          },
        }),
      ],
    }).then(({ x, y }) => {
      if (active?.panel !== panel) return;
      panel.style.transform = `translate(${x}px, ${y}px)`;
      panel.style.opacity = "";
    });
  });
  active = { reference, panel, pinned, stopPositioning };
  reference.setAttribute("aria-expanded", "true");
  reference.setAttribute("aria-controls", panel.id);
  if (pinned) panel.focus({ preventScroll: true });
  return true;
}

function referenceAt(target: EventTarget | null) {
  const reference =
    target instanceof Element
      ? target.closest<HTMLAnchorElement>(
          `${footnoteReference}[aria-haspopup="dialog"]`,
        )
      : null;
  return reference && !active?.panel.contains(reference) ? reference : null;
}

function inside(preview: Preview, target: EventTarget | null): boolean {
  return (
    target instanceof Node &&
    (preview.reference.contains(target) || preview.panel.contains(target))
  );
}

function canDismiss(preview: Preview) {
  return !preview.pinned && !preview.panel.contains(document.activeElement);
}

function pointerOver(event: PointerEvent) {
  if (event.pointerType !== "mouse" || event.buttons) return;
  if (active && inside(active, event.target)) {
    clearTimeout(dismissTimer);
    clearTimeout(hoverTimer);
    return;
  }
  const reference = referenceAt(event.target);
  if (
    !reference ||
    referenceAt(event.relatedTarget) === reference ||
    (active && !canDismiss(active))
  )
    return;

  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => {
    if (reference.isConnected && (!active || canDismiss(active)))
      open(reference, false);
  }, hoverDelay);
}

function scheduleDismiss(preview: Preview) {
  clearTimeout(dismissTimer);
  dismissTimer = setTimeout(() => {
    if (active === preview && canDismiss(preview)) close();
  }, dismissDelay);
}

function pointerOut(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  const reference = referenceAt(event.target);
  if (reference && referenceAt(event.relatedTarget) !== reference)
    clearTimeout(hoverTimer);
  if (
    active &&
    inside(active, event.target) &&
    !inside(active, event.relatedTarget)
  )
    scheduleDismiss(active);
}

function pointerDown(event: PointerEvent) {
  clearTimeout(hoverTimer);
  // Keep a hover preview open through selection drags, including a release outside the panel.
  pointerDownInPanel =
    event.target instanceof Node && !!active?.panel.contains(event.target);
  if (active && pointerDownInPanel) {
    active.pinned = true;
    clearTimeout(dismissTimer);
  }
}

function activate(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return;
  const reference = referenceAt(event.target);
  if (
    !reference ||
    reference.hasAttribute("target") ||
    reference.hasAttribute("download")
  )
    return;
  clearTimeout(hoverTimer);

  if (active?.reference === reference) {
    if (active.pinned) close(true);
    else {
      active.pinned = true;
      clearTimeout(dismissTimer);
      active.panel.focus({ preventScroll: true });
    }
  } else if (!open(reference, true)) return;
  event.preventDefault();
}

function enableReferences() {
  for (const reference of document.querySelectorAll<HTMLAnchorElement>(
    footnoteReference,
  )) {
    if (!reference.hasAttribute("aria-haspopup") && footnoteTarget(reference)) {
      reference.setAttribute("aria-haspopup", "dialog");
      reference.setAttribute("aria-expanded", "false");
    }
  }
}

function reset() {
  clearTimeout(hoverTimer);
  close();
}

if (typeof HTMLElement.prototype.showPopover === "function") {
  // This Quartz resource is loaded once. Delegation also handles references swapped in by SPA navigation.
  document.addEventListener("nav", enableReferences);
  document.addEventListener("prenav", reset);
  window.addEventListener("popstate", reset);
  window.addEventListener("pagehide", reset);
  document.addEventListener("pointerover", pointerOver);
  document.addEventListener("pointerout", pointerOut);
  document.addEventListener("pointerdown", pointerDown, { capture: true });
  document.addEventListener(
    "click",
    (event) => {
      if (
        active &&
        !inside(active, event.target) &&
        (event.detail === 0 || !pointerDownInPanel)
      )
        close();
    },
    { capture: true },
  );
  document.addEventListener("click", activate);
  document.addEventListener("focusout", (event) => {
    if (
      !active ||
      !inside(active, event.target) ||
      inside(active, event.relatedTarget)
    )
      return;
    if (!active.reference.matches(":hover") && !active.panel.matches(":hover"))
      scheduleDismiss(active);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    clearTimeout(hoverTimer);
    if (!active) return;
    event.preventDefault();
    close(active.panel.contains(document.activeElement));
  });
  enableReferences();
}
