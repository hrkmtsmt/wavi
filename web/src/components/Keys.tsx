import type { Copy } from "../i18n";
import { Column, Grid } from "./Grid";
import { KeyCombo } from "./KeyCombo";
import { Section } from "./Section";

/** The shortcuts of the app's help panel one on each surface so they don't read as a single block: the description on the left and the keys on the right, like the app's KeyRow. */
export function Keys({ copy }: { copy: Copy }) {
  const items: [string[], string][] = [
    [["⌘", "O"], copy.keys.open],
    [["⌘", "N"], copy.keys.new],
    [["⌘", "V"], copy.keys.paste],
    [["⌘", "⇧", "C"], copy.keys.copyAll],
    [["⌘", "W"], copy.keys.closeTab],
    [["⌘", ","], copy.keys.settings],
  ];
  return (
    <Section title={copy.shortcuts}>
      <Grid type="ul">
        {items.map(([keys, label]) => (
          <Column key={label} type="li" size="md">
            <div className="card key">
              <span>{label}</span>
              <KeyCombo keys={keys} />
            </div>
          </Column>
        ))}
      </Grid>
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("Keys", () => {
    it("lists the help panel's shortcuts in its order, one cap per key", () => {
      const { container } = render(<Keys copy={copy.en} />);
      const combos = [...container.querySelectorAll(".combo")].map((combo) => [...combo.querySelectorAll("kbd")].map((kbd) => kbd.textContent));
      expect(combos).toEqual([["⌘", "O"], ["⌘", "N"], ["⌘", "V"], ["⌘", "⇧", "C"], ["⌘", "W"], ["⌘", ","]]);
    });

    it("labels the shortcuts in the page's language", () => {
      const { container } = render(<Keys copy={copy.ja} />);
      const labels = [...container.querySelectorAll(".key > span:first-child")].map((label) => label.textContent);
      expect(labels).toEqual(["開く", "新規", "貼り付け", "全部コピー", "タブを閉じる", "設定"]);
    });
  });
}
