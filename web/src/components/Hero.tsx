import { DownloadIcon } from "@primer/octicons-react";
import type { Copy } from "../i18n";
import { repository } from "../site";
import { AppWindow } from "./AppWindow";

/** Two columns: the category line, heading, description and the one download button on the left; the app window on the right, wider than its column and running off the page's right edge. On phones the window drops below the text. */
export function Hero({ copy }: { copy: Copy }) {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <div className="hero-heading">
          <p className="category">{copy.category}</p>
          <h1>
            {copy.headline[0]}
            <br />
            {copy.headline[1]}
          </h1>
        </div>
        <p className="lead">
          {copy.lead[0]}
          <br />
          {copy.lead[1]}
        </p>
        {/* Always the latest release's Wavi.zip; release.yml attaches it under this name every time. */}
        <a className="download" href={`${repository}/releases/latest/download/Wavi.zip`}>
          <DownloadIcon size={16} aria-hidden="true" />
          {copy.download}
        </a>
      </div>
      <div className="hero-window">
        <AppWindow copy={copy} />
      </div>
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
      expect(container.querySelector(".hero-heading")?.firstElementChild?.textContent).toBe(
        "Lightweight text editor for macOS · Free",
      );
    });

    it("downloads the latest release's Wavi.zip from the one button", () => {
      render(<Hero copy={copy.en} />);
      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(screen.getByRole("link", { name: "Download for free" }).getAttribute("href")).toBe(
        "https://github.com/hrkmtsmt/wavi/releases/latest/download/Wavi.zip",
      );
    });

    it("puts the app window after the text", () => {
      const { container } = render(<Hero copy={copy.ja} />);
      expect([...(container.querySelector(".hero")?.children ?? [])].map((child) => child.className)).toEqual(["hero-text", "hero-window"]);
      expect(screen.getByRole("img").getAttribute("aria-label")).toBe(copy.ja.windowLabel);
    });

    it("is the #top the header's name links to", () => {
      const { container } = render(<Hero copy={copy.en} />);
      expect(container.querySelector("section")?.id).toBe("top");
    });
  });
}
