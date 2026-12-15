import type { Copy } from "../i18n";
import { Section } from "./Section";

/** The questions on the left and their answers on the right, all open. */
export function Faq({ copy }: { copy: Copy }) {
  const { faq } = copy;
  return (
    <Section title={faq.title}>
      <dl className="faq">
        {faq.items.map(({ question, answer, link }) => (
          <div key={question} className="split">
            <dt>{question}</dt>
            <dd>
              {answer}
              {link && (
                <>
                  <br />
                  <a href={link.href}>{link.text}</a>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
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
      expect(container.querySelectorAll("dt")).toHaveLength(5);
      expect([...container.querySelectorAll("dd")].every((answer) => answer.textContent)).toBe(true);
    });

    it("links to the first-launch steps in the app's README", () => {
      render(<Faq copy={copy.en} />);
      expect(screen.getByRole("link", { name: "See the steps" }).getAttribute("href")).toBe(
        "https://github.com/hrkmtsmt/wavi/blob/main/app/README.md#opening-it-the-first-time",
      );
    });
  });
}
