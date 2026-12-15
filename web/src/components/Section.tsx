import type { ReactNode } from "react";

/** A section of the page: its heading, then its content, on the page's left edge. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");

  describe("Section", () => {
    it("puts a second-level heading before its content", () => {
      const { container } = render(<Section title="Questions.">content</Section>);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Questions.");
      expect(container.textContent).toBe("Questions.content");
    });
  });
}
