import type { Copy } from "../i18n";
import { DownloadButton } from "./DownloadButton";
import { Mascot } from "./Mascot";

/** The second download button, with the mascot looking over the footer's line. */
export function Closing({ copy }: { copy: Copy }) {
  return (
    <section className="closing">
      <div>
        <h2>{copy.closing}</h2>
        <DownloadButton copy={copy} place="bottom" />
      </div>
      <Mascot />
    </section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("Closing", () => {
    it("offers the download again, as the bottom button", () => {
      render(<Closing copy={copy.ja} />);
      expect(screen.getByRole("link", { name: copy.ja.download }).id).toBe("download-bottom");
    });
  });
}
