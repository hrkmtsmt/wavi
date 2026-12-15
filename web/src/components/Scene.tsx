import type { ReactNode } from "react";
import { isShown } from "../race";
import { CopyFace } from "./CopyFace";
import { KeyCombo } from "./KeyCombo";
import { TrafficLights } from "./TrafficLights";

type Range = { from?: number; until?: number };

/** One thing in a scene, shown from one step until another. src/race.ts turns parts on and off; the HTML has them as they are at the last step. */
function Part({ className, from, until, last, children }: Range & { className: string; last: number; children?: ReactNode }) {
  return (
    <span className={className} data-from={from} data-until={until} data-off={isShown(last, from, until) ? undefined : ""}>
      {children}
    </span>
  );
}

/** The pasted text as bars. The second line has a stray mark until it is fixed. */
function Text({ pasted, fixed, selected, last }: { pasted: number; fixed: number; selected?: number; last: number }) {
  return (
    <Part className="scene-text" from={pasted} last={last}>
      {selected && <Part className="scene-selection" from={selected} last={last} />}
      <i style={{ width: "56%" }} />
      <i style={{ width: "32%" }}>
        <Part className="scene-mistake" until={fixed} last={last} />
        <Part className="scene-caret" from={fixed} until={fixed + 1} last={last} />
      </i>
      <i style={{ width: "72%" }} />
      <i style={{ width: "48%" }} />
    </Part>
  );
}

/** Open, paste, fix, copy: a window that opens blank, with the copy button in it. */
export function WaviScene({ copyLabel, copiedLabel }: { copyLabel: string; copiedLabel: string }) {
  const last = 4;
  return (
    <div className="scene" aria-hidden="true">
      <Part className="scene-window" from={1} last={last}>
        <span className="scene-top">
          <TrafficLights />
          <span className="scene-tab" />
        </span>
        <span className="scene-body">
          <Text pasted={2} fixed={3} last={last} />
        </span>
        <span className="scene-copy">
          <Part className="copy-ink" until={4} last={last}>
            <CopyFace label={copyLabel} />
          </Part>
          <Part className="copy-ink" from={4} last={last}>
            <CopyFace label={copiedLabel} done />
          </Part>
        </span>
      </Part>
    </div>
  );
}

/** Wait, last project, new file, paste, fix, select all, copy: an editor of no particular make, with a sidebar and tabs. */
export function EditorScene() {
  const last = 7;
  return (
    <div className="scene" aria-hidden="true">
      <Part className="scene-window" from={1} last={last}>
        <span className="scene-top">
          <TrafficLights />
          <Part className="scene-tab other" from={2} last={last} />
          <Part className="scene-tab other" from={2} last={last} />
          <Part className="scene-tab" from={3} last={last} />
        </span>
        <Part className="scene-loading" until={2} last={last} />
        <Part className="scene-sidebar" from={2} last={last}>
          {["72%", "48%", "56%", "40%", "64%", "48%"].map((width, index) => (
            <i key={index} style={{ width }} />
          ))}
        </Part>
        <span className="scene-body beside">
          <Part className="scene-text project" from={2} until={3} last={last}>
            {["64%", "80%", "40%", "72%", "56%", "32%"].map((width, index) => (
              <i key={index} style={{ width }} />
            ))}
          </Part>
          <Text pasted={4} fixed={5} selected={6} last={last} />
        </span>
        <span className="scene-keys">
          <Part className="scene-key" from={6} until={7} last={last}>
            <KeyCombo keys={["⌘", "A"]} />
          </Part>
          <Part className="scene-key" from={7} last={last}>
            <KeyCombo keys={["⌘", "C"]} />
          </Part>
        </span>
      </Part>
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("scenes", () => {
    it("are drawings, hidden from screen readers", () => {
      const { container } = render(
        <>
          <WaviScene copyLabel="Copy" copiedLabel="Done" />
          <EditorScene />
        </>,
      );
      expect([...container.children].every((scene) => scene.getAttribute("aria-hidden") === "true")).toBe(true);
    });

    it("show the last step in the HTML: Wavi has copied", () => {
      const { container } = render(<WaviScene copyLabel="Copy" copiedLabel="Done" />);
      expect([...container.querySelectorAll(".copy-ink:not([data-off])")].map((button) => button.textContent)).toEqual(["Done"]);
    });
  });
}
