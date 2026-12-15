/** What the app's status bar says about a text, worked out the same way as the app (app/Sources/Model). Both the build and the demo's script use these. */

/** The file name's extension in capitals, or TEXT (TextDocument.kindLabel). */
export function kindLabel(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1).toUpperCase() : "TEXT";
}

/** The size in UTF-8. Units are 1000 bytes apart, like Finder's (ByteFormat). */
export function sizeLabel(text: string): string {
  const bytes = new TextEncoder().encode(text).length;
  if (bytes < 1000) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1000;
  let unit = 0;
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000;
    unit += 1;
  }
  return `${value.toFixed(value < 100 ? 1 : 0)} ${units[unit]}`;
}

/** Empty text has no lines, and a line break at the very end doesn't start a new one (TextDecoder.lineCount). */
export function lineCount(text: string): number {
  if (text === "") return 0;
  const breaks = text.match(/\r\n|\r|\n/g)?.length ?? 0;
  return /[\r\n]$/.test(text) ? breaks : breaks + 1;
}

/** Fills {n} in the singular or plural wording. */
export function linesLabel(text: string, wording: { line: string; lines: string }): string {
  const count = lineCount(text);
  return (count === 1 ? wording.line : wording.lines).replace("{n}", String(count));
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe("status bar labels", () => {
    it.each([
      ["webhook-event.json", "JSON"],
      ["名称未設定", "TEXT"],
      [".env", "TEXT"],
    ])("kind of %s is %s", (name, kind) => {
      expect(kindLabel(name)).toBe(kind);
    });

    it.each([
      ["", "0 B"],
      ["あ", "3 B"],
      ["a".repeat(999), "999 B"],
      ["a".repeat(1000), "1.0 KB"],
      ["a".repeat(18_600), "18.6 KB"],
      ["a".repeat(2_400_000), "2.4 MB"],
    ])("sizes text in UTF-8 bytes (%#)", (text, size) => {
      expect(sizeLabel(text)).toBe(size);
    });

    it.each([
      ["", 0],
      ["a", 1],
      ["a\n", 1],
      ["a\nb", 2],
      ["\n\n", 2],
      ["a\r\nb\rc", 3],
    ])("counts the lines of %j as %i", (text, count) => {
      expect(lineCount(text)).toBe(count);
    });

    it("words one line and several apart", () => {
      const wording = { line: "{n} line", lines: "{n} lines" };
      expect([linesLabel("", wording), linesLabel("a", wording), linesLabel("a\nb", wording)]).toEqual(["0 lines", "1 line", "2 lines"]);
    });
  });
}
