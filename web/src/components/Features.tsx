import type { ReactNode } from "react";
import type { Copy, Feature } from "../i18n";
import { Card } from "./Card";
import { CopyFace } from "./CopyFace";
import { KeyCombo } from "./KeyCombo";
import { Lines } from "./Lines";
import { Section } from "./Section";

/** A feature's words, and a small sample of it at the bottom of the card. */
function FeatureCard({ feature, children }: { feature: Feature; children: ReactNode }) {
  return (
    <Card title={feature.title}>
      <p>
        <Lines lines={feature.text} />
      </p>
      <div className="sample">{children}</div>
    </Card>
  );
}

/** What Wavi makes easier. The samples are plain text and lists, with no capsule around them. */
export function Features({ copy }: { copy: Copy }) {
  const { features } = copy;
  return (
    <Section title={features.title}>
      <div className="grid">
        <FeatureCard feature={features.size}>
          <dl className="facts">
            {features.size.facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </FeatureCard>
        <FeatureCard feature={features.fullWidthSpace}>
          <pre>
            host: localhost{"\n"}port:<span className="subtle">□</span>5432{"\n"}user: app
          </pre>
        </FeatureCard>
        <FeatureCard feature={features.copyAll}>
          <span className="copy-sample">
            <KeyCombo keys={["⌘", "⇧", "C"]} />
            <span className="copy-ink">
              <CopyFace label={copy.demo.copied} done />
            </span>
          </span>
        </FeatureCard>
        <FeatureCard feature={features.terminal}>
          <code>
            <span className="subtle">$ </span>
            <b>wv</b> ./build.log
          </code>
        </FeatureCard>
      </div>
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");

  describe("Features", () => {
    it("has the four features under one heading", () => {
      render(<Features copy={copy.ja} />);
      expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(copy.ja.features.title);
      expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
        "開いた瞬間に、大きさがわかる。",
        "全角スペースが、見える。",
        "押すだけで、全部コピー。",
        "ターミナルからも、開く。",
      ]);
    });

    it("shows samples, not controls", () => {
      render(<Features copy={copy.en} />);
      expect(screen.queryAllByRole("button")).toHaveLength(0);
    });
  });
}
