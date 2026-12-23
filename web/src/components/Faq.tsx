import type { Copy } from "../i18n";
import { Accordion } from "./Accordion";
import { Section } from "./Section";

/** The common questions, closed until a visitor opens one. */
export function Faq({ copy }: { copy: Copy }) {
  const { faq } = copy;
  return (
    <Section title={faq.title}>
      <Accordion
        items={faq.items.map(({ question, answer }) => ({ title: question, content: <p>{answer}</p> }))}
      />
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Faq", () => {
    it.each(locales)("answers every question (%s)", (locale) => {
      const { container } = render(<Faq copy={copy[locale]} />);
      expect(container.querySelectorAll("summary")).toHaveLength(4);
      expect([...container.querySelectorAll(".accordion-content")].every((answer) => answer.textContent)).toBe(true);
    });
  });
}
