import type { Copy } from "../i18n";

/** The shortcuts of the app's help panel as a ruled list with no box around it: the description on the left and one cap per key on the right, like the app's KeyRow and KeyCap. The wv command follows on its own line. */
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
    <section className="keys-wrap">
      <p className="kicker">{copy.shortcuts}</p>
      <ul className="keys">
        {items.map(([keys, label]) => (
          <li key={label}>
            <span>{label}</span>
            <span className="combo">
              {keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className="terminal">
        <span className="kicker">{copy.terminal}</span>
        <code>
          <b>$ wv</b> ./file.txt
        </code>
        <span className="note">{copy.terminalNote}</span>
      </p>
    </section>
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
      const labels = [...container.querySelectorAll(".keys li > span:first-child")].map((label) => label.textContent);
      expect(labels).toEqual(["開く", "新規", "貼り付け", "全部コピー", "タブを閉じる", "設定"]);
    });

    it("ends with the wv command", () => {
      const { container } = render(<Keys copy={copy.en} />);
      expect(container.querySelector(".terminal code")?.textContent).toBe("$ wv ./file.txt");
    });
  });
}
