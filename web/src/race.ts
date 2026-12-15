/** How long each step shows. It is the same everywhere, so two cards side by side differ only in their number of steps. */
const stepDuration = 900;

/** Whether a part of a scene shows at a step: from its first step until just before another. */
export function isShown(step: number, from = 0, until = Infinity): boolean {
  return from <= step && step < until;
}

function show(card: HTMLElement, step: number): void {
  const steps = [...card.querySelectorAll("li")].map((item) => item.textContent ?? "");
  // The shorter side waits on its last step while the other goes on.
  const current = Math.min(step, steps.length);
  for (const part of card.querySelectorAll<HTMLElement>("[data-from], [data-until]")) {
    const { from, until } = part.dataset;
    part.toggleAttribute("data-off", !isShown(current, from ? Number(from) : undefined, until ? Number(until) : undefined));
  }
  card.querySelectorAll(".progress > *").forEach((segment, index) => segment.toggleAttribute("data-off", index >= current));
  const caption = card.querySelector(".step-name");
  if (caption) caption.textContent = steps[current - 1] ?? "";
  const count = card.querySelector(".step-count");
  if (count) count.textContent = `${current} / ${steps.length}`;
}

/** Plays the steps of a section's cards, side by side when there are two, once when they come into view and again from the button. The page already shows the last step, which stays as it is for visitors who prefer less motion and without JavaScript. */
export function startRace(root: HTMLElement): void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cards = [...root.querySelectorAll<HTMLElement>(".step-card")];
  const button = root.querySelector<HTMLButtonElement>(".race-button");
  if (!button) return;
  const last = Math.max(...cards.map((card) => card.querySelectorAll("li").length));
  let timer: ReturnType<typeof setTimeout> | undefined;

  const go = (step: number) => {
    clearTimeout(timer);
    cards.forEach((card) => show(card, step));
    button.dataset.state = step < last ? "playing" : "ended";
    if (step < last) timer = setTimeout(() => go(step + 1), stepDuration);
  };

  button.hidden = false;
  button.addEventListener("click", () => go(button.dataset.state === "playing" ? last : 0));
  cards.forEach((card) => show(card, 0));
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Pressing the button first already started it.
      if (!button.dataset.state) go(0);
    },
    { threshold: 0.5 },
  );
  observer.observe(cards[0].closest(".grid") ?? root);
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe("isShown", () => {
    it("shows a part from its first step until just before its end", () => {
      expect([1, 2, 3, 4].map((step) => isShown(step, 2, 4))).toEqual([false, true, true, false]);
      expect([isShown(0), isShown(7, 4)]).toEqual([true, true]);
    });
  });
}
