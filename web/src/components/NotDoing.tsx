import { AppsIcon, CodeIcon, EyeIcon, FileDirectoryIcon, GitBranchIcon, ListOrderedIcon, PlugIcon, SparkleIcon, ToolsIcon } from "@primer/octicons-react";
import type { ReactNode } from "react";
import type { Copy } from "../i18n";
import { Column, Grid } from "./Grid";
import { Replay } from "./Replay";
import { Section } from "./Section";
import { TrafficLights } from "./TrafficLights";

// In the order of copy.notDoing.items.
const icons = [PlugIcon, FileDirectoryIcon, ListOrderedIcon, SparkleIcon, EyeIcon, GitBranchIcon, CodeIcon];

/** A part of the full editor that goes away at a step. The HTML has the last step, with all of them gone. */
function Gone({ at, className, children }: { at: number; className: string; children?: ReactNode }) {
  return (
    <span className={`tidy-part ${className}`} data-until={at} data-off="">
      {children}
    </span>
  );
}

/** A full editor that loses one part at a time until only the text is left. The parts go in the order of copy.notDoing.items. */
function TidyWindow() {
  return (
    <div className="scene tidy" aria-hidden="true">
      <span className="tidy-window">
        <span className="scene-top">
          <TrafficLights />
        </span>
        <Gone at={1} className="tidy-extensions">
          <PlugIcon size={16} />
          <ToolsIcon size={16} />
          <AppsIcon size={16} />
        </Gone>
        <Gone at={2} className="tidy-project">
          {["72%", "48%", "56%", "40%", "64%", "48%"].map((width, index) => (
            <i key={index} style={{ width }} />
          ))}
        </Gone>
        <Gone at={3} className="tidy-numbers">
          {"1\n2\n3\n4\n5"}
        </Gone>
        <Gone at={5} className="tidy-preview">
          {["56%", "100%", "80%", "88%"].map((width, index) => (
            <i key={index} style={{ width }} />
          ))}
        </Gone>
        <Gone at={6} className="tidy-git">
          <GitBranchIcon size={16} />
          main ↓2 ↑1
        </Gone>
        <span className="tidy-code">
          <Gone at={7} className="tidy-colors" />
          <TidyText />
        </span>
      </span>
    </div>
  );
}

/** The text, in colors until highlighting goes. */
function TidyText() {
  return (
    <span className="tidy-text">
      {"{\n  "}
      <b>"id"</b>
      {": "}
      <em>42</em>
      {",\n  "}
      <b>"paid"</b>
      {": "}
      <em>true</em>
      {"\n}"}
      <Gone at={4} className="tidy-ghost">
        {'\n{ "id": 43 }'}
      </Gone>
    </span>
  );
}

/** What Wavi leaves to other editors: a full editor drops each of them in turn (src/race.ts), and the chips below are struck as they go. */
export function NotDoing({ copy }: { copy: Copy }) {
  const { notDoing } = copy;
  return (
    <Section title={notDoing.title}>
      <Grid>
        <Column size="full">
          <div className="step-card card">
            <TidyWindow />
            <ul className="not-doing">
              {notDoing.items.map((item, index) => {
                const Icon = icons[index];
                return (
                  <li key={item} data-from={index + 1}>
                    <Icon size={16} aria-hidden="true" />
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        </Column>
      </Grid>
      <Replay copy={copy} note={notDoing.note} />
    </Section>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("NotDoing", () => {
    it("lists every item, then whose job they are", () => {
      render(<NotDoing copy={copy.ja} />);
      expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(copy.ja.notDoing.items);
      expect(screen.getByText(copy.ja.notDoing.note)).toBeTruthy();
    });

    it.each(locales)("has an icon and a part of the window for every item (%s)", (locale) => {
      const { container } = render(<NotDoing copy={copy[locale]} />);
      const items = screen.getAllByRole("listitem");
      expect(items.every((item) => item.querySelector("svg"))).toBe(true);
      const steps = new Set([...container.querySelectorAll<HTMLElement>(".tidy-part")].map((part) => Number(part.dataset.until)));
      expect([...steps].sort()).toEqual(items.map((item) => Number(item.dataset.from)));
    });

    it("shows only the text in the HTML, with every part gone", () => {
      const { container } = render(<NotDoing copy={copy.ja} />);
      expect(container.querySelectorAll(".tidy-part:not([data-off])")).toHaveLength(0);
    });
  });
}
