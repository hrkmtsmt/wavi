import type { ReactNode } from "react";

/** Columns the page's content lines up on: 4 on a phone, 8 from 640px and 12 from 1024px. Fill it with Column. */
export function Grid({ type: Tag = "div", children }: { type?: "div" | "ul"; children: ReactNode }) {
  return <Tag className="grid">{children}</Tag>;
}

/** How much of the Grid's row a Column takes. full: all of it. xl: half, or all of it on a phone. md: a third, half from 640px to 1024px, or all of it on a phone. */
export type ColumnSize = "full" | "xl" | "md";

export function Column({ type: Tag = "div", size, children }: { type?: "div" | "li"; size: ColumnSize; children: ReactNode }) {
  return <Tag className={`column column-${size}`}>{children}</Tag>;
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");

  describe("Grid", () => {
    it("is a list when its columns are items", () => {
      render(
        <Grid type="ul">
          <Column type="li" size="md">
            one
          </Column>
        </Grid>,
      );
      expect(screen.getByRole("list").className).toBe("grid");
      expect(screen.getByRole("listitem").className).toBe("column column-md");
    });
  });
}
