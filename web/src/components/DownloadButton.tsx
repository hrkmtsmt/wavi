import { DownloadIcon } from "@primer/octicons-react";
import type { Copy } from "../i18n";
import { downloadUrl } from "../site";

/** The download button. src/analytics.ts sends its clicks to GA4 as a download event with the link's id as link_id, so each place on the page has its own id. */
export function DownloadButton({ copy, place }: { copy: Copy; place: "top" | "bottom" }) {
  return (
    <a id={`download-${place}`} className="download" href={downloadUrl}>
      <DownloadIcon size={16} aria-hidden="true" />
      {copy.download}
    </a>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("DownloadButton", () => {
    it.each(["top", "bottom"] as const)("downloads the latest release's Wavi.dmg, with an id that says it is the %s one", (place) => {
      render(<DownloadButton copy={copy.en} place={place} />);
      const link = screen.getByRole("link", { name: "Download for free" });
      expect(link.getAttribute("href")).toBe("https://github.com/hrkmtsmt/wavi/releases/latest/download/Wavi.dmg");
      expect(link.id).toBe(`download-${place}`);
    });
  });
}
