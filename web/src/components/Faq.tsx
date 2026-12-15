import type { Copy } from "../i18n";
import { Accordion } from "./Accordion";
import { DetailLink } from "./DetailLink";
import { Section } from "./Section";

/** The common questions, closed until a visitor opens one. */
export function Faq({ copy }: { copy: Copy }) {
  const { faq } = copy;
  return (
    <Section title={faq.title}>
      <Accordion
        items={faq.items.map(({ question, answer, link }) => ({
          title: question,
          content: (
            <>
              <p>{answer}</p>
              {link && <DetailLink {...link} />}
            </>
          ),
        }))}
      />
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Faq", () => {
    it.each(locales)("answers every question (%s)", (locale) => {
      const { container } = render(<Faq copy={copy[locale]} />);
      expect(container.querySelectorAll("summary")).toHaveLength(5);
      expect([...container.querySelectorAll(".accordion-content")].every((answer) => answer.textContent)).toBe(true);
    });

    it("links to the first-launch steps in the app's README", () => {
      render(<Faq copy={copy.en} />);
      expect(screen.getByRole("link", { name: "See the steps" }).getAttribute("href")).toBe(
        "https://github.com/hrkmtsmt/wavi/blob/main/app/README.md#opening-it-the-first-time",
      );
    });
  });
}
