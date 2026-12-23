import type { Copy } from "../i18n";
import { Container } from "./Container";

/** The name's note on the left; the privacy policy, the other language and the copyright on the right. */
export function Footer({ copy, privacyHref, otherLanguageHref }: { copy: Copy; privacyHref: string; otherLanguageHref: string }) {
  return (
    <footer className="footer">
      <Container>
        <span>{copy.footerNote}</span>
        <span className="footer-end">
          <a href={privacyHref}>{copy.privacy.title}</a>
          <a href={otherLanguageHref} hrefLang={copy.lang === "ja" ? "en" : "ja"} lang={copy.lang === "ja" ? "en" : "ja"}>
            {copy.otherLanguage}
          </a>
          <span>© 2026 hrkmtsmt</span>
        </span>
      </Container>
    </footer>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("Footer", () => {
    it("links to the other language, written in that language", () => {
      render(<Footer copy={copy.en} privacyHref="/privacy/" otherLanguageHref="/" />);
      const link = screen.getByRole("link", { name: "日本語" });
      expect(link.getAttribute("href")).toBe("/");
      expect(link.getAttribute("hreflang")).toBe("ja");
      expect(link.getAttribute("lang")).toBe("ja");
    });

    it("shows the note on the name, the privacy policy and the copyright", () => {
      render(<Footer copy={copy.ja} privacyHref="/privacy/" otherLanguageHref="/en/" />);
      expect(screen.getByRole("contentinfo").textContent).toBe(`${copy.ja.footerNote}${copy.ja.privacy.title}${copy.ja.otherLanguage}© 2026 hrkmtsmt`);
    });
  });
}
