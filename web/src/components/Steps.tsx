import type { Copy } from "../i18n";
import { Card } from "./Card";
import { Section } from "./Section";

function StepList({ name, steps }: { name: string; steps: string[] }) {
  return (
    <Card title={name}>
      <ol>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </Card>
  );
}

/** The steps to a copy in Wavi next to an example of the steps in a full editor. The example isn't a measurement, so it names no product. */
export function Steps({ copy }: { copy: Copy }) {
  const { steps } = copy;
  return (
    <Section title={steps.title}>
      <div className="grid steps">
        <StepList name="Wavi" steps={steps.wavi} />
        <StepList name={steps.otherName} steps={steps.other} />
      </div>
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen, within } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Steps", () => {
    it.each(locales)("compares four steps with seven (%s)", (locale) => {
      render(<Steps copy={copy[locale]} />);
      expect(screen.getAllByRole("list").map((list) => within(list).getAllByRole("listitem").length)).toEqual([4, 7]);
    });
  });
}
