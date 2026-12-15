import { firstLaunchGuide } from "./site";

/** Every word on the site, in each language. Components take one `Copy` and never hold text of their own. */
export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];

/** A feature's heading and its lines of text, broken where they read best. */
export type Feature = { title: string; text: string[] };

export type Copy = {
  lang: Locale;
  title: string;
  description: string;
  /** The line above the headline that says what Wavi is, in the words other editors use: the category, the platform and the price. */
  category: string;
  headline: [string, string];
  lead: [string, string];
  download: string;
  demo: {
    /** Names the app window in the hero, which visitors can edit in. */
    label: string;
    /** The line above it that says so. */
    hint: string;
    tabsLabel: string;
    textLabel: string;
    placeholder: string;
    /** The tabs, in order. The text is what each one holds when the page loads. */
    files: { name: string; text: string }[];
    /** The status bar's line count; {n} is the number. */
    line: string;
    lines: string;
    copy: string;
    /** The copy button after a copy, as the app words it. */
    copied: string;
    /** The copy button when the browser refuses to write to the clipboard; the text is selected by then. */
    copyByHand: string;
  };
  /** The shortcuts, worded as the app's help panel words them (app/Sources/Model/Strings.swift). */
  keys: { open: string; new: string; paste: string; copyAll: string; closeTab: string; settings: string };
  shortcuts: string;
  features: {
    title: string;
    /** The status bar of a log file, as the sample: its kind, size, line count and encoding. */
    size: Feature & { status: [string, string, string, string] };
    fullWidthSpace: Feature;
    copyAll: Feature;
    terminal: Feature;
    vim: Feature;
  };
  steps: { title: string; wavi: string[]; otherName: string; other: string[]; again: string; stop: string; note: string };
  notDoing: { title: string; items: string[]; note: string };
  faq: { title: string; items: { question: string; answer: string; link?: { text: string; href: string } }[] };
  closing: string;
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

const webhookEvent = `{
  "id": "event_8sLk2Yb1Rt3QmZ",
  "type": "invoice.paid",
  "created": "2026-12-12T09:41:07Z",
  "livemode": false,
  "data": {
    "invoice": {
      "id": "inv_0a2Yb1RtQmZ8rL",
      "amount": 4800,
      "currency": "jpy",
      "status": "paid"
    }
  }
}`;

export const copy: Record<Locale, Copy> = {
  ja: {
    lang: "ja",
    title: "Wavi|無料のmacOS用軽量テキストエディタ",
    description: "落としたファイルも、貼ったログも。開いた瞬間に、サイズと中身がわかる。無料のmacOS用軽量テキストエディタ。",
    category: "無料のmacOS用軽量テキストエディタ",
    headline: ["エディタを立ち上げる", "ほどでもない時に。"],
    lead: ["落としたファイルも、貼ったログも。", "開いた瞬間に、サイズと中身がわかる。"],
    download: "無料でダウンロード",
    demo: {
      label: "Waviを試す",
      hint: "ここで試せます。直して、コピーしてみてください。",
      tabsLabel: "開いているファイル",
      textLabel: "本文",
      placeholder: "貼り付けるか、ここに書く",
      files: [
        { name: "webhook-event.json", text: webhookEvent },
        {
          name: "memo.md",
          text: "# 本番切り替え手順\n\n1. メンテナンス表示をON\n2. DBスナップショットを取得\n3. マイグレーション実行\n4. ヘルスチェック確認\n5. メンテナンス表示をOFF\n\nTODO: ロールバック手順を追記",
        },
        { name: "名称未設定", text: "" },
      ],
      line: "{n}行",
      lines: "{n}行",
      copy: "コピー",
      copied: "できた",
      copyByHand: "⌘Cでコピー",
    },
    keys: { open: "開く", new: "新規", paste: "貼り付け", copyAll: "全部コピー", closeTab: "タブを閉じる", settings: "設定" },
    shortcuts: "ショートカット",
    features: {
      title: "見て、直して、終わり。",
      size: {
        title: "開いた瞬間に、大きさがわかる。",
        text: ["形式、サイズ、行数、文字コード。", "コピーする前に、貼れる量かがわかる。"],
        status: ["LOG", "240 KB", "3120行", "UTF-8"],
      },
      fullWidthSpace: { title: "全角スペースが、見える。", text: ["動かない設定ファイルの犯人を、", "目をこらして探さなくていい。"] },
      copyAll: { title: "押すだけで、全部コピー。", text: ["全選択はいらない。", "⌘⇧Cでも同じ。"] },
      terminal: { title: "ターミナルからも、開く。", text: ["Finderに戻らず、そのまま中身を見る。", "はじめに、アプリの「?」から入れる。"] },
      vim: { title: "Vimのキーでも、直せる。", text: ["いつもの指の動きで、そのまま直す。", "はじめに、アプリの設定でオンにする。"] },
    },
    steps: {
      title: "コピーするまでが、短い。",
      wavi: ["開く", "貼り付ける", "直す", "コピー"],
      otherName: "いつものエディタ(例)",
      other: ["起動を待つ", "前回のプロジェクトが開く", "新しいファイルを作る", "貼り付ける", "直す", "全部選ぶ", "コピー"],
      again: "もう一度見る",
      stop: "止める",
      note: "同じ間隔で1手ずつ進めた例です。実際の速さではありません。",
    },
    notDoing: {
      title: "やらないこと。",
      items: ["拡張機能", "プロジェクト管理", "行番号", "AI補完", "プレビュー", "Git連携", "シンタックスハイライト"],
      note: "それは、いつものエディタの仕事です。",
    },
    faq: {
      title: "よくある質問。",
      items: [
        { question: "無料ですか?", answer: "無料です。すべての機能を使えます。" },
        { question: "開いた中身は、どこかに送られますか?", answer: "送りません。Waviに通信する機能はありません。" },
        { question: "どのMacで動きますか?", answer: "macOS 26以降で動きます。Windows版とLinux版はありません。" },
        {
          question: "最初に開けないときは?",
          answer:
            "Appleの開発者署名を付けていないため、最初の一度だけmacOSに止められます。システム設定の「プライバシーとセキュリティ」で「このまま開く」を押すと、次からは普通に開きます。",
          link: { text: "手順を見る(英語)", href: firstLaunchGuide },
        },
        { question: "なんて読むの?", answer: "ワビとも、ウェイビーとも。揺れる名前なので、どちらでも。" },
      ],
    },
    closing: "次に、ログを落とした時に。",
    footerNote: "Waviは、ワビとも、ウェイビーとも。",
    darkMode: "ダークモード",
    ogImageAlt: "Waviのアイコンと、Waviの文字",
    ogLocale: "ja_JP",
    otherLanguage: "English",
  },
  en: {
    lang: "en",
    title: "Wavi · A free, lightweight text editor for macOS",
    description: "A downloaded file, a pasted log. See its size and contents the moment it opens. A free, lightweight text editor for macOS.",
    category: "Lightweight text editor for macOS · Free",
    headline: ["For when an editor", "is too much."],
    lead: ["A downloaded file, a pasted log.", "See its size and contents the moment it opens."],
    download: "Download for free",
    demo: {
      label: "Try Wavi",
      hint: "Try it here. Change something, then copy it.",
      tabsLabel: "Open files",
      textLabel: "Text",
      placeholder: "Paste something, or type here",
      files: [
        { name: "webhook-event.json", text: webhookEvent },
        {
          name: "memo.md",
          text: "# Release steps\n\n1. Turn the maintenance page on\n2. Take a database snapshot\n3. Run the migration\n4. Check the health endpoint\n5. Turn the maintenance page off\n\nTODO: add the rollback steps",
        },
        { name: "Untitled", text: "" },
      ],
      line: "{n} line",
      lines: "{n} lines",
      copy: "Copy",
      copied: "Done",
      copyByHand: "Copy with ⌘C",
    },
    keys: { open: "Open", new: "New", paste: "Paste", copyAll: "Copy all", closeTab: "Close Tab", settings: "Settings" },
    shortcuts: "Shortcuts",
    features: {
      title: "Look, fix, done.",
      size: {
        title: "See how big it is, right away.",
        text: ["Type, size, lines and encoding.", "Know if it fits before pasting."],
        status: ["LOG", "240 KB", "3120 lines", "UTF-8"],
      },
      fullWidthSpace: { title: "Full-width spaces show up.", text: ["Unseen, they break config files.", "Wavi marks each one with a □."] },
      copyAll: { title: "One press copies it all.", text: ["No need to select everything.", "⌘⇧C does the same."] },
      terminal: { title: "Opens from the terminal, too.", text: ["No going back to Finder.", "Get wv from “?” in the app."] },
      vim: { title: "Edit with Vim keys.", text: ["Your fingers already know how.", "Turn them on once in Settings."] },
    },
    steps: {
      title: "Fewer steps to a copy.",
      wavi: ["Open", "Paste", "Fix", "Copy"],
      otherName: "Your usual editor (example)",
      other: ["Wait for it to start", "Last project opens", "Make a new file", "Paste", "Fix", "Select all", "Copy"],
      again: "Play again",
      stop: "Stop",
      note: "An example, one step at a time at the same pace. It isn’t a speed test.",
    },
    notDoing: {
      title: "What Wavi doesn’t do.",
      items: ["Extensions", "Project management", "Line numbers", "AI completion", "Previews", "Git integration", "Syntax highlighting"],
      note: "That’s your usual editor’s job.",
    },
    faq: {
      title: "Questions.",
      items: [
        { question: "Is it free?", answer: "Yes. Every feature is free to use." },
        { question: "Is what I open sent anywhere?", answer: "No. Wavi has no networking in it at all." },
        { question: "Which Macs does it run on?", answer: "macOS 26 or later. There is no Windows or Linux version." },
        {
          question: "What if it won’t open the first time?",
          answer:
            "Wavi isn’t signed with an Apple Developer ID, so macOS blocks it once. Click “Open Anyway” in System Settings → Privacy & Security, and from then on it opens normally.",
          link: { text: "See the steps", href: firstLaunchGuide },
        },
        { question: "How do you say it?", answer: "“Wabi” or “wavy”. The name sways, so either is fine." },
      ],
    },
    closing: "For the next log you download.",
    footerNote: "Say Wavi as “wabi” or “wavy”.",
    darkMode: "Dark mode",
    ogImageAlt: "The Wavi icon and the word Wavi",
    ogLocale: "en_US",
    otherLanguage: "日本語",
  },
};
