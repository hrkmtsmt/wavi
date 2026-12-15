import { ArrowRightIcon } from "@primer/octicons-react";

/** A link to more detail. On hover its arrow moves from before the text to after it. */
export function DetailLink({ href, text }: { href: string; text: string }) {
  return (
    <a className="detail-link" href={href}>
      <ArrowRightIcon size={16} aria-hidden="true" />
      {text}
      <ArrowRightIcon size={16} aria-hidden="true" />
    </a>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");

  describe("DetailLink", () => {
    it("is named by its text alone", () => {
      render(<DetailLink href="/steps" text="See the steps" />);
      expect(screen.getByRole("link", { name: "See the steps" }).getAttribute("href")).toBe("/steps");
    });
  });
}
