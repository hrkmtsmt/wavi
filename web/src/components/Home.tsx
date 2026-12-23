import type { Copy } from "../i18n";
import { Closing } from "./Closing";
import { Faq } from "./Faq";
import { Features } from "./Features";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Keys } from "./Keys";
import { NotDoing } from "./NotDoing";
import { Steps } from "./Steps";

/** The page, in the order a visitor asks: what is it and how does it work, what gets easier, how is it different, what won't it do, how do I use it, is there a catch, how do I start. */
export function Home({ copy, privacyHref, otherLanguageHref }: { copy: Copy; privacyHref: string; otherLanguageHref: string }) {
  return (
    <div className="root">
      <Header copy={copy} otherLanguageHref={otherLanguageHref} />
      <main>
        <Hero copy={copy} />
        <Features copy={copy} />
        <Steps copy={copy} />
        <NotDoing copy={copy} />
        <Keys copy={copy} />
        <Faq copy={copy} />
        <Closing copy={copy} />
      </main>
      <Footer copy={copy} privacyHref={privacyHref} otherLanguageHref={otherLanguageHref} />
    </div>
  );
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;
  const { render, screen } = await import("@testing-library/react");
  const { copy, locales } = await import("../i18n");

  describe("Home", () => {
    it("has a header, one main and a footer, in that order", () => {
      const { container } = render(<Home copy={copy.ja} privacyHref="/privacy/" otherLanguageHref="/en/" />);
      expect([...container.querySelector(".root")!.children].map((element) => element.tagName)).toEqual(["HEADER", "MAIN", "FOOTER"]);
      expect(screen.getAllByRole("main")).toHaveLength(1);
    });

    it.each(locales)("has one top heading and a heading for each section, in order (%s)", (locale) => {
      const text = copy[locale];
      render(<Home copy={text} privacyHref="/privacy/" otherLanguageHref="/" />);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
        text.features.title,
        text.steps.title,
        text.notDoing.title,
        text.shortcuts,
        text.faq.title,
        text.closing,
      ]);
    });

    it("has two download buttons that Analytics can tell apart", () => {
      render(<Home copy={copy.ja} privacyHref="/privacy/" otherLanguageHref="/en/" />);
      expect(screen.getAllByRole("link", { name: copy.ja.download }).map((link) => link.id)).toEqual(["download-top", "download-bottom"]);
    });
  });
}
