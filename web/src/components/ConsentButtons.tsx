import type { Copy } from "../i18n";

/** No and yes look the same, so neither is pushed. src/analytics.ts enables them. */
export function ConsentButtons({ copy }: { copy: Copy }) {
  return (
    <div className="consent-buttons">
      <button type="button" data-analytics="denied" disabled>
        {copy.consent.deny}
      </button>
      <button type="button" data-analytics="granted" disabled>
        {copy.consent.allow}
      </button>
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("ConsentButtons", () => {
    it("offers no and yes with the same look", () => {
      render(<ConsentButtons copy={copy.en} />);
      const buttons = screen.getAllByRole("button");
      expect(buttons.map((button) => button.dataset.analytics)).toEqual(["denied", "granted"]);
      expect(new Set(buttons.map((button) => button.className)).size).toBe(1);
    });
  });
}
