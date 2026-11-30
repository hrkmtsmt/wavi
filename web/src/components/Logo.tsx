import source from "../assets/logo.svg?raw";

// The drawing lives in its own SVG file because it is licensed apart from the code, under CC BY 4.0 (LICENSE-ASSETS at the repository root). This component only sizes it.
const viewBox = /viewBox="([^"]+)"/.exec(source)?.[1] ?? "0 0 100 100";
const drawing = source.slice(source.indexOf(">", source.indexOf("<svg")) + 1, source.lastIndexOf("</svg>")).trim();

/** The app icon. The header, the favicons and the social preview image (src/images.ts) all draw it from here. */
export function Logo({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={viewBox}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: drawing }}
    />
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render } = await import("@testing-library/react");

  describe("Logo", () => {
    it.each([16, 32, 180])("draws at %ipx, hidden from screen readers", (size) => {
      const { container } = render(<Logo size={size} />);
      const svg = container.querySelector("svg");
      expect(svg?.getAttribute("width")).toBe(String(size));
      expect(svg?.getAttribute("height")).toBe(String(size));
      expect(svg?.getAttribute("aria-hidden")).toBe("true");
    });

    it("stands alone as an SVG file, for the favicon", () => {
      const { container } = render(<Logo size={32} />);
      expect(container.querySelector("svg")?.getAttribute("xmlns")).toBe("http://www.w3.org/2000/svg");
    });

    it("draws the whole logo from the asset file", () => {
      const { container } = render(<Logo size={32} />);
      expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 100 100");
      expect(container.querySelectorAll("linearGradient, rect, path, circle")).toHaveLength(6);
    });
  });
}
