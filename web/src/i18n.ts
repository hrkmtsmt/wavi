/** Every word on the site, in each language. Components take one `Copy` and never hold text of their own. */
export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];

export type Copy = {
  lang: Locale;
  title: string;
  description: string;
  /** The line above the headline that says what Wavi is, in the words other editors use: the category, the platform and the price. */
  category: string;
  headline: [string, string];
  lead: [string, string];
  download: string;
  /** Describes the drawing of the app window in the hero. */
  windowLabel: string;
  /** The line count on the drawn window's status bar. */
  windowLines: string;
  copy: string;
  /** The shortcuts, worded as the app's help panel words them (app/Sources/Model/Strings.swift). */
  keys: { open: string; new: string; paste: string; copyAll: string; closeTab: string; settings: string };
  shortcuts: string;
  terminal: string;
  terminalNote: string;
  footerNote: string;
  /** The header toggle's accessible name; aria-pressed says whether dark is on. */
  darkMode: string;
  /** Describes /og.png, the social preview image, which is the same for every language. */
  ogImageAlt: string;
  /** The Open Graph locale, e.g. ja_JP. */
  ogLocale: string;
  /** The link to the other language, written in that language. */
  otherLanguage: string;
};

export const copy: Record<Locale, Copy> = {
  ja: {
    lang: "ja",
    title: "Wavi — 無料の macOS 用 軽量テキストエディタ",
    description: "落としたファイルも、貼ったログも。開いた瞬間に、サイズと中身がわかる。無料の macOS 用 軽量テキストエディタ。",
    category: "macOS 用 軽量テキストエディタ ・ 無料",
    headline: ["エディタを立ち上げる", "ほどでもない時に。"],
    lead: ["落としたファイルも、貼ったログも。", "開いた瞬間に、サイズと中身がわかる。"],
    download: "無料でダウンロード",
    windowLabel:
      "webhook-event.json を開いた Wavi のウィンドウ。タブにファイル名、本文に JSON、下のバーに JSON・18.6 KB・612 行・UTF-8 と表示されている",
    windowLines: "612 行",
    copy: "コピー",
    keys: { open: "開く", new: "新規", paste: "貼り付け", copyAll: "全部コピー", closeTab: "タブを閉じる", settings: "設定" },
    shortcuts: "ショートカット",
    terminal: "ターミナル",
    terminalNote: "ターミナルからも開けます。",
    footerNote: "Wavi — ワビとも、ウェイビーとも。",
    darkMode: "ダークモード",
    ogImageAlt: "Wavi のアイコンと、Wavi の文字",
    ogLocale: "ja_JP",
    otherLanguage: "English",
  },
  en: {
    lang: "en",
    title: "Wavi — A free, lightweight text editor for macOS",
    description: "A downloaded file, a pasted log. See its size and contents the moment it opens. A free, lightweight text editor for macOS.",
    category: "Lightweight text editor for macOS · Free",
    headline: ["For when an editor", "is too much."],
    lead: ["A downloaded file, a pasted log.", "See its size and contents the moment it opens."],
    download: "Download for free",
    windowLabel:
      "The Wavi window with webhook-event.json open. The tab shows the file name, the body shows the JSON, and the bar below says JSON, 18.6 KB, 612 lines, UTF-8",
    windowLines: "612 lines",
    copy: "Copy",
    keys: { open: "Open", new: "New", paste: "Paste", copyAll: "Copy all", closeTab: "Close Tab", settings: "Settings" },
    shortcuts: "Shortcuts",
    terminal: "Terminal",
    terminalNote: "Open from the terminal, too.",
    footerNote: "Wavi — say “wabi” or “wavy”.",
    darkMode: "Dark mode",
    ogImageAlt: "The Wavi icon and the word Wavi",
    ogLocale: "en_US",
    otherLanguage: "日本語",
  },
};
