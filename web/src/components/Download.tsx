import type { Copy } from "../i18n";
import { DownloadButton } from "./DownloadButton";
import { Lines } from "./Lines";

/** The download button, with what a visitor checks before pressing it right below. */
export function Download({ copy, place }: { copy: Copy; place: "top" | "bottom" }) {
  return (
    <div className="download-block">
      <DownloadButton copy={copy} place={place} />
      <p className="download-notes">
        <Lines lines={copy.downloadNotes} />
      </p>
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Download", () => {
    it.each(locales)("puts the requirements and what vouches for the app under the button (%s)", (locale) => {
      const { container } = render(<Download copy={copy[locale]} place="top" />);
      expect([...container.querySelector(".download-block")!.children].map((child) => child.className)).toEqual(["download", "download-notes"]);
      expect(container.querySelector(".download-notes")?.innerHTML).toBe(copy[locale].downloadNotes.join("<br>"));
    });
  });
}
