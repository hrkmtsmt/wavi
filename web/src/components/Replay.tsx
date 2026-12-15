import { SquareFillIcon, SyncIcon } from "@primer/octicons-react";
import type { Copy } from "../i18n";

/** The button that stops or replays a drawing (src/race.ts), an icon with its label beside it, and a line of text below. Hidden until the script runs, since without it nothing plays. */
export function Replay({ copy, note }: { copy: Copy; note: string }) {
  return (
    <div className="race-foot">
      <button type="button" className="race-button" hidden>
        <span className="race-again">
          <span className="race-icon">
            <SyncIcon size={16} aria-hidden="true" />
          </span>
          {copy.steps.again}
        </span>
        <span className="race-stop">
          <span className="race-icon">
            <SquareFillIcon size={16} aria-hidden="true" />
          </span>
          {copy.steps.stop}
        </span>
      </button>
      <p>{note}</p>
    </div>
  );
}
