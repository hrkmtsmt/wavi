import { SquareFillIcon, SyncIcon } from "@primer/octicons-react";
import type { Copy } from "../i18n";

/** The button that stops or replays a drawing (src/race.ts), and a line of text next to it. Hidden until the script runs, since without it nothing plays. */
export function Replay({ copy, note }: { copy: Copy; note: string }) {
  return (
    <div className="race-foot">
      <button type="button" className="race-button" hidden>
        <span className="race-again">
          <SyncIcon size={16} aria-hidden="true" />
          {copy.steps.again}
        </span>
        <span className="race-stop">
          <SquareFillIcon size={16} aria-hidden="true" />
          {copy.steps.stop}
        </span>
      </button>
      <p>{note}</p>
    </div>
  );
}
