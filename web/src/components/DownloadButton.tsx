import { DownloadIcon } from "@primer/octicons-react";
import type { Copy } from "../i18n";
import { downloadUrl } from "../site";

/** The download button. GA4 counts its clicks as file_download and sends the link's id as link_id (https://support.google.com/analytics/answer/9216061), so each place on the page has its own id. */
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
    it.each(["top", "bottom"] as const)("downloads the latest release's Wavi.zip, with an id that says it is the %s one", (place) => {
      render(<DownloadButton copy={copy.en} place={place} />);
      const link = screen.getByRole("link", { name: "Download for free" });
      expect(link.getAttribute("href")).toBe("https://github.com/hrkmtsmt/wavi/releases/latest/download/Wavi.zip");
      expect(link.id).toBe(`download-${place}`);
    });
  });
}
