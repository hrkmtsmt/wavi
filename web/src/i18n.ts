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
  /** The question visitors in Europe get before Google Analytics loads (src/analytics.ts). */
  consent: { label: string; question: string; allow: string; deny: string };
  /** The privacy page. Keep it true to what the site loads and stores. */
  privacy: {
    title: string;
    pageTitle: string;
    description: string;
    /** The date of the last change. */
    updated: string;
    sections: { title: string; text: string[]; links?: { label: string; href: string }[] }[];
    choice: { title: string; text: string; granted: string; denied: string };
  };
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
    downloadNotes: ["macOS 26以降、Apple silicon搭載のMac", "オープンソース(MIT)・Appleの公証済み・自動アップデート"],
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
        { question: "開いた中身は、どこかに送られますか?", answer: "送りません。Waviが通信するのは、アップデートの確認とダウンロードの時だけです。設定で止められます。" },
        { question: "どのMacで動きますか?", answer: "macOS 26以降の、Apple silicon搭載のMacで動きます。Intel Mac版、Windows版、Linux版はありません。" },
        { question: "なんて読むの?", answer: "ワビとも、ウェイビーとも。揺れる名前なので、どちらでも。" },
      ],
    },
    closing: "次に、ログを落とした時に。",
    footerNote: "Waviは、ワビとも、ウェイビーとも。",
    consent: {
      label: "アクセスの計測",
      question: "サイトを直す参考に、Google Analyticsで見られ方を計測してもいいですか? 許可すると、Cookieを保存します。",
      allow: "許可する",
      deny: "許可しない",
    },
    privacy: {
      title: "プライバシーポリシー",
      pageTitle: "プライバシーポリシー|Wavi",
      description: "Waviのアプリが通信するのは、アップデートの時だけです。サイトでは、Google Analyticsで見られ方を計測しています。",
      updated: "2026年12月24日",
      sections: [
        { title: "アプリ", text: ["開いた中身も、使い方の記録も、どこにも送りません。", "Waviのアプリが通信するのは、アップデートの確認とダウンロードの時だけです。1日に1回GitHubに確認し、その時にIPアドレスとWaviのバージョンがGitHubに伝わります。自動の確認は、設定で止められます。"] },
        { title: "サイトで試せるウィンドウ", text: ["サイトのウィンドウに書いたり貼り付けたりした中身は、送りも保存もしません。"] },
        {
          title: "アクセスの計測",
          text: [
            "このサイトは、Googleが提供するGoogle Analyticsを使っています。どこから来た人が、どのページを見て、ダウンロードしたかを知り、サイトを直すためです。広告には使いません。",
            "集めるのは、見たページ、来る前にいたサイト、スクロールや押したリンク、おおまかな地域、ブラウザと端末の種類、言語です。同じ人の訪問かを見分けるために、_gaで始まる名前のCookieを最長2年保存します。名前やメールアドレスは集めません。",
            "データはGoogleが処理し、日本やお住まいの国の外にあるサーバーで扱われることがあります。訪問者ごとのデータは、最長14か月で消えます。",
            "欧州経済領域、イギリス、スイスから見ている時と、国がわからない時は、許可をもらうまで計測しません。これは同意に基づく計測で、同意はいつでも取り消せます。",
          ],
          links: [
            { label: "Googleのサービスを使うサイトから集めた情報を、Googleがどう使うか", href: "https://policies.google.com/technologies/partner-sites?hl=ja" },
            { label: "Googleのプライバシーポリシー", href: "https://policies.google.com/privacy?hl=ja" },
          ],
        },
        {
          title: "サイトを表示するための通信",
          text: [
            "サイトはCloudflareから配信し、文字の表示にGoogle Fontsを使っています。そのため、IPアドレスとブラウザの情報が、CloudflareとGoogleに送られます。計測の許可が要るかを決めるために、Cloudflareが見分けた国も使いますが、保存しません。",
            "ダウンロードはGitHubから始まります。その時の情報は、GitHubが扱います。",
          ],
          links: [
            { label: "Cloudflareのプライバシーポリシー(英語)", href: "https://www.cloudflare.com/privacypolicy/" },
            { label: "Google Fontsのプライバシーについて(英語)", href: "https://developers.google.com/fonts/faq/privacy" },
            { label: "GitHubのプライバシーについて(英語)", href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
          ],
        },
        { title: "ブラウザに保存する設定", text: ["ライトとダークの選択と、計測を許可したかどうかを、お使いのブラウザに保存します。ほかには送りません。"] },
        {
          title: "問い合わせ",
          text: ["このサイトの運営者は、hrkmtsmtです。データの確認や削除の希望、質問は、GitHubのIssueで受け付けます。Issueは誰でも読めるので、個人情報は書かないでください。欧州にお住まいの方は、お住まいの国の監督機関に申し立てることもできます。"],
          links: [{ label: "GitHubのIssue", href: "https://github.com/hrkmtsmt/wavi/issues" }],
        },
      ],
      choice: {
        title: "計測の設定",
        text: "許可しない場合は、計測を止め、Google AnalyticsのCookieを消します。",
        granted: "今は、計測を許可しています。",
        denied: "今は、計測していません。",
      },
    },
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
    downloadNotes: ["macOS 26 or later, Apple silicon", "Open source (MIT) · Notarized by Apple · Updates itself"],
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
        { question: "Is what I open sent anywhere?", answer: "No. Wavi only goes online to check for updates and download them, and you can turn that off in Settings." },
        { question: "Which Macs does it run on?", answer: "Macs with Apple silicon, on macOS 26 or later. There is no Intel, Windows or Linux version." },
        { question: "How do you say it?", answer: "“Wabi” or “wavy”. The name sways, so either is fine." },
      ],
    },
    closing: "For the next log you download.",
    footerNote: "Say Wavi as “wabi” or “wavy”.",
    consent: {
      label: "Analytics",
      question: "May this site measure visits with Google Analytics, to help improve it? If you allow it, it stores cookies.",
      allow: "Allow",
      deny: "Don’t allow",
    },
    privacy: {
      title: "Privacy policy",
      pageTitle: "Privacy policy · Wavi",
      description: "The Wavi app only goes online to update itself. The website measures visits with Google Analytics.",
      updated: "December 24, 2026",
      sections: [
        { title: "The app", text: ["Neither what you open nor how you use it is sent anywhere.", "The Wavi app only goes online to check for updates and download them. It asks GitHub once a day, which tells GitHub your IP address and your version of Wavi. You can turn the automatic checks off in Settings."] },
        { title: "The window you can try on the site", text: ["What you type or paste into the window on this site is neither sent nor stored."] },
        {
          title: "Measuring visits",
          text: [
            "This site uses Google Analytics, a service by Google, to learn where visitors come from, which pages they see and whether they download Wavi, so the site can be improved. It is not used for advertising.",
            "It collects the pages you see, the site you came from, scrolling and the links you press, your rough location, the kind of browser and device, and your language. To tell whether visits are from the same person, it stores cookies with names that start with _ga for up to 2 years. It does not collect your name or email address.",
            "Google processes the data, and may do so on servers outside your country. Data about individual visitors is deleted after 14 months at most.",
            "If you visit from the European Economic Area, the United Kingdom or Switzerland, or your country is unknown, nothing is measured until you allow it. That measuring is based on your consent, which you can withdraw at any time.",
          ],
          links: [
            { label: "How Google uses information from sites that use its services", href: "https://policies.google.com/technologies/partner-sites?hl=en" },
            { label: "Google’s privacy policy", href: "https://policies.google.com/privacy?hl=en" },
          ],
        },
        {
          title: "Showing the site",
          text: [
            "Cloudflare serves this site, and its fonts come from Google Fonts, so your IP address and browser details reach Cloudflare and Google. The country Cloudflare detects is also used to decide whether to ask before measuring, and is not stored.",
            "Downloads come from GitHub, which handles the information about them.",
          ],
          links: [
            { label: "Cloudflare’s privacy policy", href: "https://www.cloudflare.com/privacypolicy/" },
            { label: "Privacy and Google Fonts", href: "https://developers.google.com/fonts/faq/privacy" },
            { label: "GitHub’s privacy statement", href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
          ],
        },
        { title: "Settings kept in your browser", text: ["Your choice of light or dark, and whether you allow measuring, are stored in your browser and sent nowhere."] },
        {
          title: "Contact",
          text: ["This site is run by hrkmtsmt. To ask to see or delete data, or to ask a question, open an issue on GitHub. Anyone can read issues, so please leave personal information out. If you live in Europe, you can also complain to your country’s data protection authority."],
          links: [{ label: "Issues on GitHub", href: "https://github.com/hrkmtsmt/wavi/issues" }],
        },
      ],
      choice: {
        title: "Your choice",
        text: "If you don’t allow it, measuring stops and the Google Analytics cookies are removed.",
        granted: "Measuring is allowed.",
        denied: "Nothing is being measured.",
      },
    },
    darkMode: "Dark mode",
    ogImageAlt: "The words “For when an editor is too much.” beside a Wavi window with a JSON file open",
    ogLocale: "en_US",
    otherLanguage: "日本語",
  },
};
