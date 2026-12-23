import type { Copy } from "../i18n";
import { ConsentButtons } from "./ConsentButtons";
import { Container } from "./Container";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** The privacy policy, ending with the switch for Google Analytics. Keep it true to src/analytics.ts and to what else the pages load. */
export function Privacy({ copy, homeHref, privacyHref, otherLanguageHref }: { copy: Copy; homeHref: string; privacyHref: string; otherLanguageHref: string }) {
  const { privacy } = copy;
  return (
    <div className="root" id="top">
      <Header copy={copy} homeHref={homeHref} otherLanguageHref={otherLanguageHref} />
      <main className="privacy">
        <Container>
          <h1>{privacy.title}</h1>
          <p>{privacy.updated}</p>
          {privacy.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.links && (
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section id="analytics">
            <h2>{privacy.choice.title}</h2>
            <p>{privacy.choice.text}</p>
            <ConsentButtons copy={copy} />
            <p role="status" data-analytics-status="" data-granted={privacy.choice.granted} data-denied={privacy.choice.denied} />
          </section>
        </Container>
      </main>
      <Footer copy={copy} privacyHref={privacyHref} otherLanguageHref={otherLanguageHref} />
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Privacy", () => {
    it.each(locales)("has every section, then the choice (%s)", (locale) => {
      const text = copy[locale];
      render(<Privacy copy={text} homeHref="/" privacyHref="/privacy/" otherLanguageHref="/en/privacy/" />);
      expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(text.privacy.title);
      expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
        ...text.privacy.sections.map((section) => section.title),
        text.privacy.choice.title,
      ]);
      expect(screen.getAllByRole("button", { name: new RegExp(`${text.consent.allow}|${text.consent.deny}`) })).toHaveLength(2);
    });

    it("says the same things in both languages", () => {
      const shape = (locale: "ja" | "en") => copy[locale].privacy.sections.map((section) => [section.text.length, section.links?.length ?? 0]);
      expect(shape("en")).toEqual(shape("ja"));
    });

    it("links the name back to the home page", () => {
      render(<Privacy copy={copy.en} homeHref="/en/" privacyHref="/en/privacy/" otherLanguageHref="/privacy/" />);
      expect(screen.getByRole("link", { name: "Wavi" }).getAttribute("href")).toBe("/en/");
    });
  });
}
