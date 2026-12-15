import source from "../assets/logo.svg?raw";

// The logo without its background square, from the same file as Logo (CC BY 4.0, LICENSE-ASSETS at the repository root).
const drawing = source.slice(source.indexOf(">", source.indexOf("<svg")) + 1, source.lastIndexOf("</svg>")).replace(/<rect[^>]*>/, "");

/** The logo's character, cropped below the eyes so it looks out from behind the footer's line. */
export function Mascot() {
  return <svg className="mascot" width="232" height="152" viewBox="21 33 58 38" aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawing }} />;
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("Mascot", () => {
    it("draws the body and two eyes without the icon's background, hidden from screen readers", () => {
      const { container } = render(<Mascot />);
      expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
      expect(container.querySelectorAll("rect")).toHaveLength(0);
      expect(container.querySelectorAll("path")).toHaveLength(1);
      expect(container.querySelectorAll("circle")).toHaveLength(2);
    });
  });
}
