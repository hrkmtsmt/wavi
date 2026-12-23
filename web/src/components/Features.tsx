import { CheckIcon } from "@primer/octicons-react";
import type { ReactNode } from "react";
import type { Copy, Feature } from "../i18n";
import { Card } from "./Card";
import { Column, type ColumnSize, Grid } from "./Grid";
import { Lines } from "./Lines";
import { Section } from "./Section";

/** Every feature has the same parts: a title, two lines of text and one line that shows it. */
function FeatureCard({ feature, size = "xl", children }: { feature: Feature; size?: ColumnSize; children: ReactNode }) {
  return (
    <Column size={size}>
      <Card title={feature.title}>
        <p>
          <Lines lines={feature.text} />
        </p>
        <div className="sample">{children}</div>
      </Card>
    </Column>
  );
}

/** What Wavi makes easier. The last card takes a whole row, so an odd number of them leaves no hole. */
export function Features({ copy }: { copy: Copy }) {
  const { features } = copy;
  const [kind, size, lines, encoding] = features.size.status;
  const [before, marked, after] = features.local.sample;
  return (
    <Section title={features.title}>
      <Grid>
        <FeatureCard feature={features.size}>
          <span>{kind}</span>
          <b>{size}</b>
          <span>{lines}</span>
          <span>{encoding}</span>
        </FeatureCard>
        <FeatureCard feature={features.local}>
          <span>
            {before}
            <b>{marked}</b>
            {after}
          </span>
        </FeatureCard>
        <FeatureCard feature={features.copyAll}>
          <span>⌘⇧C</span>
          <b>
            <CheckIcon size={16} aria-hidden="true" />
            {copy.demo.copied}
          </b>
        </FeatureCard>
        <FeatureCard feature={features.terminal}>
          <span>
            $ <b>wv</b> ./build.log
          </span>
        </FeatureCard>
        <FeatureCard feature={features.vim} size="full">
          <b>NORMAL</b>
          <span>hjkl</span>
          <span>ci"</span>
          <span>dd</span>
        </FeatureCard>
      </Grid>
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Features", () => {
    it("has the five features under one heading", () => {
      render(<Features copy={copy.ja} />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(copy.ja.features.title);
      expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
        "開いた瞬間に、大きさがわかる。",
        "全角スペースが、見える。",
        "押すだけで、全部コピー。",
        "ターミナルからも、開く。",
        "Vimのキーでも、直せる。",
      ]);
    });

    it.each(locales)("builds every card the same way: a title, two lines of text and a sample (%s)", (locale) => {
      const { container } = render(<Features copy={copy[locale]} />);
      const cards = [...container.querySelectorAll(".card")];
      expect(cards).toHaveLength(5);
      for (const card of cards) {
        expect([...card.children].map((part) => part.tagName)).toEqual(["H3", "P", "DIV"]);
        expect(card.querySelectorAll("p br")).toHaveLength(1);
      }
    });

    it("shows full-width spaces in Japanese, and opening by double-click in English", () => {
      const { container, rerender } = render(<Features copy={copy.ja} />);
      const sample = () => container.querySelectorAll(".sample")[1].textContent;
      expect(sample()).toBe("port:□5432");
      rerender(<Features copy={copy.en} />);
      expect(sample()).toBe("build.log → Wavi");
    });

    it("shows samples, not controls", () => {
      render(<Features copy={copy.en} />);
      expect(screen.queryAllByRole("button")).toHaveLength(0);
    });
  });
}
