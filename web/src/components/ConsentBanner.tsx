import type { Copy } from "../i18n";
import { ConsentButtons } from "./ConsentButtons";

/** Asks visitors in Europe before Google Analytics loads. Hidden in the HTML; src/analytics.ts shows it where it is needed. It covers no content the visitor can't scroll to, and doesn't block the page. */
export function ConsentBanner({ copy, privacyHref }: { copy: Copy; privacyHref: string }) {
  const { consent } = copy;
  return (
    <section className="consent" aria-label={consent.label} hidden>
      <p>
        {consent.question} <a href={privacyHref}>{copy.privacy.title}</a>
      </p>
      <ConsentButtons copy={copy} />
    </section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("ConsentBanner", () => {
    it.each(locales)("stays hidden until the script shows it, and links to the policy (%s)", (locale) => {
      const { container } = render(<ConsentBanner copy={copy[locale]} privacyHref="/privacy/" />);
      expect(container.querySelector<HTMLElement>(".consent")!.hidden).toBe(true);
      expect(container.querySelector("a")!.getAttribute("href")).toBe("/privacy/");
    });
  });
}
