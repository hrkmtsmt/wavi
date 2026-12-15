import type { Copy } from "../i18n";
import { Container } from "./Container";
import { DownloadButton } from "./DownloadButton";

/** The second download button, under a last line. */
export function Closing({ copy }: { copy: Copy }) {
  return (
    <section className="closing">
      <Container>
        <h2>{copy.closing}</h2>
        <DownloadButton copy={copy} place="bottom" />
      </Container>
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
