import type { ReactNode } from "react";

/** A flat rounded surface with a bold title. Unlike a card that links somewhere, it doesn't react to the pointer. */
export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");

  describe("Card", () => {
    it("puts a third-level heading before its content", () => {
      const { container } = render(<Card title="Wavi">content</Card>);
      expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("Wavi");
      expect(container.textContent).toBe("Wavicontent");
    });
  });
}
