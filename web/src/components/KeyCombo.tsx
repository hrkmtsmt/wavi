/** One cap per key, like the app's KeyCap. */
export function KeyCombo({ keys }: { keys: string[] }) {
  return (
    <span className="combo">
      {keys.map((key) => (
        <kbd key={key}>{key}</kbd>
      ))}
    </span>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("KeyCombo", () => {
    it("draws one cap per key", () => {
      const { container } = render(<KeyCombo keys={["⌘", "⇧", "C"]} />);
      expect([...container.querySelectorAll("kbd")].map((kbd) => kbd.textContent)).toEqual(["⌘", "⇧", "C"]);
    });
  });
}
