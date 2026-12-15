import { SquareFillIcon, SyncIcon } from "@primer/octicons-react";
import type { ReactNode } from "react";
import type { Copy } from "../i18n";
import { Card } from "./Card";
import { EditorScene, WaviScene } from "./Scene";
import { Section } from "./Section";

/** The scene, then the step it is on and how far along that is. The whole list is there for screen readers, and src/race.ts reads the step names from it. */
function StepCard({ name, steps, scene }: { name: string; steps: string[]; scene: ReactNode }) {
  return (
    <div className="step-card">
      <Card title={name}>
        {scene}
        <div aria-hidden="true">
          <div className="step-caption">
            <b className="step-name">{steps.at(-1)}</b>
            <span className="step-count">{`${steps.length} / ${steps.length}`}</span>
          </div>
          <div className="progress">
            {steps.map((step) => (
              <i key={step} />
            ))}
          </div>
        </div>
        <ol className="visually-hidden">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

/** The steps to a copy in Wavi next to an example of the steps in a full editor, played side by side at the same pace (src/race.ts). The example isn't a measurement, so it names no product and the note says so. */
export function Steps({ copy }: { copy: Copy }) {
  const { steps, demo } = copy;
  return (
    <Section title={steps.title}>
      <div className="grid steps">
        <StepCard name="Wavi" steps={steps.wavi} scene={<WaviScene copyLabel={demo.copy} copiedLabel={demo.copied} />} />
        <StepCard name={steps.otherName} steps={steps.other} scene={<EditorScene />} />
      </div>
      <div className="race-foot">
        <button type="button" className="race-button" hidden>
          <span className="race-again">
            <SyncIcon size={16} aria-hidden="true" />
            {steps.again}
          </span>
          <span className="race-stop">
            <SquareFillIcon size={16} aria-hidden="true" />
            {steps.stop}
          </span>
        </button>
        <p>{steps.note}</p>
      </div>
    </Section>
  );
}

if (import.meta.vitest) {
  const { afterEach, beforeEach, describe, expect, it, vi } = import.meta.vitest;
  const { act, fireEvent, render, screen, within } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");
  const { startRace } = await import("../race");

  describe("Steps", () => {
    let enterView = () => {};
    let reduced = false;

    beforeEach(() => {
      vi.useFakeTimers();
      reduced = false;
      vi.stubGlobal("matchMedia", () => ({ matches: reduced }));
      vi.stubGlobal(
        "IntersectionObserver",
        class {
          constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
            enterView = () => callback([{ isIntersecting: true }]);
          }
          observe() {}
          disconnect() {}
        },
      );
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    });

    const open = () => {
      const { container } = render(<Steps copy={copy.en} />);
      startRace(container.querySelector("section")!);
      return {
        captions: () => [...container.querySelectorAll(".step-caption")].map((caption) => caption.textContent),
        button: container.querySelector<HTMLButtonElement>(".race-button")!,
      };
    };

    it.each(locales)("compares four steps with seven (%s)", (locale) => {
      render(<Steps copy={copy[locale]} />);
      expect(screen.getAllByRole("list").map((list) => within(list).getAllByRole("listitem").length)).toEqual([4, 7]);
    });

    it("plays both at the same pace once in view, and Wavi waits at its end", () => {
      const race = open();
      expect(race.captions()).toEqual(["0 / 4", "0 / 7"]);
      enterView();
      act(() => vi.advanceTimersByTime(900 * 4));
      expect(race.captions()).toEqual(["Copy4 / 4", "Paste4 / 7"]);
      act(() => vi.advanceTimersByTime(900 * 3));
      expect(race.captions()).toEqual(["Copy4 / 4", "Copy7 / 7"]);
      expect(race.button.dataset.state).toBe("ended");
    });

    it("stops at the last step from the button, and plays again from the start", () => {
      const race = open();
      enterView();
      fireEvent.click(race.button);
      expect([race.captions()[1], race.button.dataset.state]).toEqual(["Copy7 / 7", "ended"]);
      fireEvent.click(race.button);
      expect([race.captions()[1], race.button.dataset.state]).toEqual(["0 / 7", "playing"]);
    });

    it("stays on the last step for visitors who prefer less motion", () => {
      reduced = true;
      const race = open();
      expect(race.captions()).toEqual(["Copy4 / 4", "Copy7 / 7"]);
      expect(race.button.hidden).toBe(true);
    });
  });
}
