import type { Copy } from "../i18n";
import { Gear } from "./Gear";
import { TrafficLights } from "./TrafficLights";

/** The body text of the drawn window: as many lines of webhook-event.json as fit above the status bar. */
const lines = [
  "{",
  '  "id": "event_8sLk2Yb1Rt3QmZ",',
  '  "type": "invoice.paid",',
  '  "created": "2026-12-12T09:41:07Z",',
  '  "livemode": false,',
  '  "data": {',
  '    "invoice": {',
  '      "id": "inv_0a2Yb1RtQmZ8rL",',
  '      "amount": 4800,',
  '      "currency": "jpy",',
  '      "customer": "cus_R7xP2mQe9Ls",',
  '      "status": "paid",',
  '      "lines": [',
  "        {",
  '          "description": "Team plan",',
  '          "quantity": 3,',
  '          "unit_amount": 1600',
];

/** The Wavi window with webhook-event.json open, drawn in the app's own points on a 900 × 600 window and scaled with container units (see .app-window in global.css). Its colors follow the page's light or dark. */
export function AppWindow({ copy }: { copy: Copy }) {
  return (
    <div className="app-window-frame">
      <div className="app-window" role="img" aria-label={copy.windowLabel}>
        <div className="aw-lights" aria-hidden="true">
          <TrafficLights />
        </div>
        <div className="aw-tabs" aria-hidden="true">
          <span className="aw-track">
            <span className="aw-tab selected">
              webhook-event.json
              <span className="aw-close">×</span>
            </span>
            <span className="aw-tab">memo.md</span>
          </span>
          <span className="aw-round">+</span>
        </div>
        <pre className="aw-text" aria-hidden="true">
          {lines.join("\n")}
        </pre>
        <div className="aw-status" aria-hidden="true">
          <span className="aw-bar">
            <span>JSON</span>
            <b>18.6 KB</b>
            <span>{copy.windowLines}</span>
            <span>UTF-8</span>
            <span className="aw-copy">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="5" y="5" width="8" height="9" rx="2" />
                <path d="M3 10V4a2 2 0 0 1 2-2h5" />
              </svg>
              {copy.copy}
            </span>
          </span>
          <span className="aw-round">?</span>
          <span className="aw-round">
            <Gear />
          </span>
        </div>
      </div>
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("AppWindow", () => {
    it("is one picture, described by its label", () => {
      render(<AppWindow copy={copy.ja} />);
      expect(screen.getByRole("img").getAttribute("aria-label")).toBe(copy.ja.windowLabel);
    });

    it("hides the drawing inside from screen readers", () => {
      const { container } = render(<AppWindow copy={copy.en} />);
      const parts = [...container.querySelectorAll(".app-window > *")];
      expect(parts.length).toBeGreaterThan(0);
      expect(parts.every((part) => part.getAttribute("aria-hidden") === "true")).toBe(true);
    });

    it("shows the open file's kind, size, lines and encoding in the status bar, in the page's language", () => {
      const { container } = render(<AppWindow copy={copy.en} />);
      expect([...container.querySelectorAll(".aw-bar > *")].map((item) => item.textContent)).toEqual(["JSON", "18.6 KB", "612 lines", "UTF-8", "Copy"]);
    });
  });
}
