import type { Copy } from "../i18n";
import { Section } from "./Section";

/** What Wavi leaves to other editors, as plain words in a line. */
export function NotDoing({ copy }: { copy: Copy }) {
  const { notDoing } = copy;
  return (
    <Section title={notDoing.title}>
      <ul className="not-doing">
        {notDoing.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>{notDoing.note}</p>
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("NotDoing", () => {
    it("lists every item, then whose job they are", () => {
      render(<NotDoing copy={copy.ja} />);
      expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(copy.ja.notDoing.items);
      expect(screen.getByText(copy.ja.notDoing.note)).toBeTruthy();
    });
  });
}
