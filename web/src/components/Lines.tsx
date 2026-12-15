import { Fragment } from "react";

/** JetBrains Mono on Google Fonts has no ⌘, ⇧ or □, so in body text they would come from Noto Sans JP, thinner than in the shortcuts and samples. */
function withSymbols(line: string) {
  return line.split(/([⌘⇧□]+)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="symbols">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Text broken into the lines i18n.ts gives it. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br />}
      {withSymbols(line)}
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

    it("sets shortcut symbols apart, so they look like the ones in the shortcuts", () => {
      const { container } = render(<Lines lines={["⌘⇧Cでも同じ。"]} />);
      expect(container.innerHTML).toBe('<span class="symbols">⌘⇧</span>Cでも同じ。');
    });
  });
}
