import type { Copy } from "../i18n";
import { kindLabel, linesLabel, sizeLabel } from "../statistics";
import { CopyFace } from "./CopyFace";
import { TrafficLights } from "./TrafficLights";

/** The Wavi window, which visitors can edit in. This is the first tab as it opens; src/demo.ts brings the tabs, the counts and the copy button to life, so they stay disabled without JavaScript. The window has only the app's controls that work here. Its colors follow the page's light or dark. */
export function AppWindow({ copy }: { copy: Copy }) {
  const { demo } = copy;
  const [first] = demo.files;
  return (
    <div className="app-window" role="group" aria-label={demo.label} data-line={demo.line} data-lines={demo.lines}>
      <div className="aw-top">
        <span className="aw-lights" aria-hidden="true">
          <TrafficLights />
        </span>
        <div className="aw-track" role="group" aria-label={demo.tabsLabel}>
          {demo.files.map((file) => (
            <button key={file.name} type="button" className="aw-tab" aria-pressed={file === first} disabled>
              {file.name}
            </button>
          ))}
        </div>
      </div>
      {demo.files.map((file) => (
        // autoComplete="off" keeps Firefox from restoring edits on reload.
        <textarea
          key={file.name}
          className="aw-text"
          aria-label={`${demo.textLabel}: ${file.name}`}
          placeholder={demo.placeholder}
          defaultValue={file.text}
          hidden={file !== first}
          wrap="off"
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
        />
      ))}
      <div className="aw-bar">
        <span className="aw-info">
          <span data-kind="">{kindLabel(first.name)}</span>
          <b data-size="">{sizeLabel(first.text)}</b>
          <span data-lines="">{linesLabel(first.text, demo)}</span>
          <span>UTF-8</span>
        </span>
        <button type="button" className="copy-ink" data-state="idle" disabled>
          <span data-face="idle">
            <CopyFace label={demo.copy} />
          </span>
          <span data-face="done">
            <CopyFace label={demo.copied} done />
          </span>
          <span data-face="manual">{demo.copyByHand}</span>
        </button>
      </div>
      <span className="visually-hidden" role="status" />
    </div>
  );
}

if (import.meta.vitest) {
  const { afterEach, beforeEach, describe, expect, it, vi } = import.meta.vitest;
  const { fireEvent, render, screen } = await import("@testing-library/react");
  const { copy } = await import("../i18n");
  const { startDemo } = await import("../demo");

  const open = (locale: "ja" | "en" = "en") => {
    const { container } = render(<AppWindow copy={copy[locale]} />);
    const root = container.querySelector<HTMLElement>(".app-window")!;
    startDemo(root);
    return {
      tab: (name: string) => screen.getByRole("button", { name }),
      text: () => container.querySelector<HTMLTextAreaElement>("textarea:not([hidden])")!,
      info: () => [...container.querySelectorAll(".aw-info > *")].map((item) => item.textContent),
      copyButton: container.querySelector<HTMLButtonElement>("button.copy-ink")!,
      status: () => screen.getByRole("status").textContent,
    };
  };
  const clipboard = (writeText: (text: string) => Promise<void>) => vi.stubGlobal("navigator", { clipboard: { writeText } });

  describe("AppWindow", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      // jsdom has no layout, so it doesn't implement scrollIntoView.
      Element.prototype.scrollIntoView = () => {};
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    });

    it("opens on the first file, with the same counts in the HTML as the script gives", () => {
      const { container } = render(<AppWindow copy={copy.ja} />);
      const info = () => container.querySelector(".aw-info")?.textContent;
      const built = info();
      startDemo(container.querySelector<HTMLElement>(".app-window")!);
      expect(info()).toBe(built);
      expect(built).toContain("JSON");
    });

    it("counts again as the visitor types", () => {
      const demo = open();
      fireEvent.input(demo.text(), { target: { value: "あ" } });
      expect(demo.info()).toEqual(["JSON", "3 B", "1 line", "UTF-8"]);
      fireEvent.input(demo.text(), { target: { value: "" } });
      expect(demo.info()).toEqual(["JSON", "0 B", "0 lines", "UTF-8"]);
    });

    it("keeps each tab's edits when switching", () => {
      const demo = open("ja");
      fireEvent.input(demo.text(), { target: { value: "edited" } });
      fireEvent.click(demo.tab("名称未設定"));
      expect(demo.tab("名称未設定").getAttribute("aria-pressed")).toBe("true");
      expect(demo.text().value).toBe("");
      expect(demo.info()).toEqual(["TEXT", "0 B", "0 行", "UTF-8"]);
      fireEvent.click(demo.tab("webhook-event.json"));
      expect(demo.text().value).toBe("edited");
    });

    it("has nothing to copy when the text is empty, like the app", () => {
      const demo = open();
      fireEvent.click(demo.tab("Untitled"));
      expect(demo.copyButton.disabled).toBe(true);
    });

    it("copies the whole text and says so for 1.6 seconds", async () => {
      const writeText = vi.fn(async () => {});
      clipboard(writeText);
      const demo = open();
      fireEvent.click(demo.copyButton);
      await vi.advanceTimersByTimeAsync(0);
      expect(writeText).toHaveBeenCalledWith(copy.en.demo.files[0].text);
      expect([demo.copyButton.dataset.state, demo.status()]).toEqual(["done", "Done"]);
      await vi.advanceTimersByTimeAsync(1600);
      expect([demo.copyButton.dataset.state, demo.status()]).toEqual(["idle", ""]);
    });

    it("selects the text to copy by hand when the browser refuses", async () => {
      clipboard(() => Promise.reject(new Error("denied")));
      const demo = open();
      fireEvent.click(demo.copyButton);
      await vi.advanceTimersByTimeAsync(0);
      expect(demo.copyButton.dataset.state).toBe("manual");
      expect([demo.text().selectionStart, demo.text().selectionEnd]).toEqual([0, demo.text().value.length]);
      await vi.advanceTimersByTimeAsync(1600);
      expect(demo.copyButton.dataset.state).toBe("idle");
    });
  });
}
