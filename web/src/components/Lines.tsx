import { Fragment } from "react";

/** Text broken into the lines i18n.ts gives it. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("Lines", () => {
    it("breaks between lines, not before the first or after the last", () => {
      const { container } = render(<Lines lines={["one", "two"]} />);
      expect(container.innerHTML).toBe("one<br>two");
    });
  });
}
