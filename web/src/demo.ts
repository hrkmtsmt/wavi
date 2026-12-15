import { kindLabel, linesLabel, sizeLabel } from "./statistics";

/** How long the copy button says it copied, as in the app (Timing.doneDuration). */
const doneDuration = 1600;

function find<T extends Element>(root: Element, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`The demo has no ${selector}`);
  return element;
}

/** Makes the AppWindow in the page work: switching tabs, counting as the visitor types, and copying. The page holds the text only in its textareas, one per tab; nothing is sent or stored, so a reload starts over. */
export function startDemo(root: HTMLElement): void {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>(".aw-tab")];
  const texts = [...root.querySelectorAll("textarea")];
  const kind = find(root, "[data-kind]");
  const size = find(root, "[data-size]");
  const lines = find(root, "[data-lines]");
  const copyButton = find<HTMLButtonElement>(root, "button.copy-ink");
  const status = find(root, "[role=status]");
  const wording = { line: root.dataset.line ?? "{n}", lines: root.dataset.lines ?? "{n}" };
  let current = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const show = (state: "idle" | "done" | "manual") => {
    clearTimeout(timer);
    copyButton.dataset.state = state;
    status.textContent = state === "idle" ? "" : (find(copyButton, `[data-face=${state}]`).textContent ?? "");
    if (state !== "idle") timer = setTimeout(() => show("idle"), doneDuration);
  };

  const count = () => {
    const text = texts[current].value;
    kind.textContent = kindLabel(tabs[current].textContent ?? "");
    size.textContent = sizeLabel(text);
    lines.textContent = linesLabel(text, wording);
    copyButton.disabled = text === "";
  };

  const select = (index: number) => {
    current = index;
    tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === index)));
    texts.forEach((text, i) => {
      text.hidden = i !== index;
    });
    show("idle");
    count();
  };

  tabs.forEach((tab, index) => {
    tab.disabled = false;
    tab.addEventListener("click", () => {
      select(index);
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  });
  texts.forEach((text) => text.addEventListener("input", count));
  copyButton.addEventListener("click", async () => {
    const text = texts[current];
    try {
      await navigator.clipboard.writeText(text.value);
      show("done");
    } catch {
      text.focus();
      text.select();
      show("manual");
    }
  });
  count();
}
