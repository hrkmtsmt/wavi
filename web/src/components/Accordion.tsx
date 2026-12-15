import { ChevronDownIcon } from "@primer/octicons-react";
import type { ReactNode } from "react";
import { Column, Grid } from "./Grid";

/** Titles that open to show their content, each on its own surface like a Card. These are <details> elements, so they open without JavaScript, by keyboard and when the browser's find-in-page lands inside. Any number can be open at once. */
export function Accordion({ items }: { items: { title: string; content: ReactNode }[] }) {
  return (
    <Grid>
      {items.map(({ title, content }) => (
        <Column key={title} size="full">
          <details className="accordion">
            <summary>
              {title}
              <ChevronDownIcon size={16} aria-hidden="true" />
            </summary>
            <div className="accordion-content">{content}</div>
          </details>
        </Column>
      ))}
    </Grid>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("Accordion", () => {
    it("starts with every item closed", () => {
      const items = [
        { title: "One", content: "first" },
        { title: "Two", content: "second" },
      ];
      const { container } = render(<Accordion items={items} />);
      const details = [...container.querySelectorAll("details")];
      expect(details.map((item) => item.open)).toEqual([false, false]);
      expect(details.map((item) => item.querySelector("summary")?.textContent)).toEqual(["One", "Two"]);
      expect(details.map((item) => item.querySelector(".accordion-content")?.textContent)).toEqual(["first", "second"]);
    });
  });
}
