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
  /** The lines under each download button: what it runs on, then what vouches for it. */
  downloadNotes: [string, string];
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
    /** The card that differs by language: full-width spaces matter to Japanese readers, opening files by double-click to the rest. The middle of the sample is bold. */
    local: Feature & { sample: [string, string, string] };
    copyAll: Feature;
    terminal: Feature;
    vim: Feature;
  };
  steps: { title: string; wavi: string[]; otherName: string; other: string[]; again: string; stop: string; note: string };
  notDoing: { title: string; items: string[]; note: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  closing: string;
  footerNote: string;
  /** The header toggle's accessible name; aria-pressed says whether dark is on. */
  darkMode: string;
  /** Describes the social preview image, /og.png or /en/og.png. */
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
    description: "ログやJSONを、開くか貼り付ける。サイズと行数がすぐわかり、1クリックで全部コピー。無料でオープンソースのmacOS用軽量テキストエディタ。",
    category: "無料でオープンソースのmacOS用軽量テキストエディタ",
    headline: ["エディタを立ち上げる", "ほどでもない時に。"],
    lead: ["ログやJSONを、開くか貼り付ける。", "サイズと行数がすぐわかり、1クリックで全部コピー。"],
    download: "無料でダウンロード",
    downloadNotes: ["macOS 26以降、Apple silicon搭載のMac", "オープンソース(MIT)・Appleの公証済み・通信なし"],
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
      local: { title: "全角スペースが、見える。", text: ["動かない設定ファイルの犯人を、", "目をこらして探さなくていい。"], sample: ["port:", "□", "5432"] },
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
      note: "それは、いつものエディタの仕事です。Waviは、その隣に。",
    },
    faq: {
      title: "よくある質問。",
      items: [
        { question: "無料ですか?", answer: "無料です。すべての機能を使えます。" },
        { question: "開いた中身は、どこかに送られますか?", answer: "送りません。Waviに通信する機能はありません。" },
        { question: "どのMacで動きますか?", answer: "macOS 26以降の、Apple silicon搭載のMacで動きます。Intel Mac版、Windows版、Linux版はありません。" },
        { question: "なんて読むの?", answer: "ワビとも、ウェイビーとも。揺れる名前なので、どちらでも。" },
      ],
    },
    closing: "次に、ログを落とした時に。",
    footerNote: "Waviは、ワビとも、ウェイビーとも。",
    darkMode: "ダークモード",
    ogImageAlt: "「エディタを立ち上げるほどでもない時に。」の文字と、JSONを開いたWaviのウィンドウ",
    ogLocale: "ja_JP",
    otherLanguage: "English",
  },
  en: {
    lang: "en",
    title: "Wavi · A free, lightweight text editor for macOS",
    description: "Open a log or a JSON file, or paste one in. See its size and line count, then copy it all in one click. A free, open-source, lightweight text editor for macOS.",
    category: "Lightweight text editor for macOS · Free and open source",
    headline: ["For when an editor", "is too much."],
    lead: ["Open a log or a JSON file, or paste one in.", "See its size and line count, then copy it all in one click."],
    download: "Download for free",
    downloadNotes: ["macOS 26 or later, Apple silicon", "Open source (MIT) · Notarized by Apple · No networking"],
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
      local: { title: "Double-click a log, get Wavi.", text: ["Pick the file types in Settings.", "Your editor keeps the rest."], sample: ["build.log → ", "Wavi", ""] },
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
      note: "That’s your usual editor’s job. Wavi sits beside it.",
    },
    faq: {
      title: "Questions.",
      items: [
        { question: "Is it free?", answer: "Yes. Every feature is free to use." },
        { question: "Is what I open sent anywhere?", answer: "No. Wavi has no networking in it at all." },
        { question: "Which Macs does it run on?", answer: "Macs with Apple silicon, on macOS 26 or later. There is no Intel, Windows or Linux version." },
        { question: "How do you say it?", answer: "“Wabi” or “wavy”. The name sways, so either is fine." },
      ],
    },
    closing: "For the next log you download.",
    footerNote: "Say Wavi as “wabi” or “wavy”.",
    darkMode: "Dark mode",
    ogImageAlt: "The words “For when an editor is too much.” beside a Wavi window with a JSON file open",
    ogLocale: "en_US",
    otherLanguage: "日本語",
  },
};
