import type { Copy } from "../i18n";
import { AppWindow } from "./AppWindow";
import { Container } from "./Container";
import { DownloadButton } from "./DownloadButton";
import { Lines } from "./Lines";

/** The category line, heading, description and download button, then the app window below them, which visitors can edit in. The same at every width. */
export function Hero({ copy }: { copy: Copy }) {
  return (
    <section id="top" className="hero">
      <Container>
        <div className="hero-text">
          <div className="hero-heading">
            <p className="category">{copy.category}</p>
            <h1>
              <Lines lines={copy.headline} />
            </h1>
          </div>
          <p className="lead">
            <Lines lines={copy.lead} />
          </p>
          <DownloadButton copy={copy} place="top" />
        </div>
        <div className="hero-window">
          <p>{copy.demo.hint}</p>
          <AppWindow copy={copy} />
        </div>
      </Container>
    </section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("Hero", () => {
    it("breaks the headline and the lead into their two lines", () => {
      const { container } = render(<Hero copy={copy.ja} />);
      expect(screen.getByRole("heading", { level: 1 }).innerHTML).toBe(copy.ja.headline.join("<br>"));
      expect(container.querySelector(".lead")?.innerHTML).toBe(copy.ja.lead.join("<br>"));
    });

    it("says what Wavi is above the headline", () => {
      const { container } = render(<Hero copy={copy.en} />);
      expect(container.querySelector(".hero-heading")?.firstElementChild?.textContent).toBe("Lightweight text editor for macOS · Free");
    });

    it("has one link, the top download button", () => {
      render(<Hero copy={copy.en} />);
      expect(screen.getAllByRole("link").map((link) => link.id)).toEqual(["download-top"]);
    });

    it("puts the app window after the text", () => {
      const { container } = render(<Hero copy={copy.ja} />);
      expect([...(container.querySelector(".container")?.children ?? [])].map((child) => child.className)).toEqual(["hero-text", "hero-window"]);
      expect(screen.getByRole("group", { name: copy.ja.demo.label })).toBeTruthy();
    });

    it("is the #top the header's name links to", () => {
      const { container } = render(<Hero copy={copy.en} />);
      expect(container.querySelector("section")?.id).toBe("top");
    });
  });
}
