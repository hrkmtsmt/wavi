<div align="center">

<img src="web/src/assets/logo.svg" alt="The Wavi icon" width="128" height="128">

# Wavi

**For when an editor is too much.**

A light, open-source text viewer and editor for macOS. Open a log or a JSON file, or paste one in. See its size and line count, then copy it all in one click.

[![Latest release](https://img.shields.io/github/v/release/hrkmtsmt/wavi?label=release&color=0a84ff)](https://github.com/hrkmtsmt/wavi/releases/latest)
[![macOS 26+](https://img.shields.io/badge/macOS-26%2B-black?logo=apple)](#install)
[![App CI](https://github.com/hrkmtsmt/wavi/actions/workflows/app.yml/badge.svg)](https://github.com/hrkmtsmt/wavi/actions/workflows/app.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

[**Download**](https://github.com/hrkmtsmt/wavi/releases/latest/download/Wavi.dmg) · [Website](https://wavi.hrkmtsmt.dev/en/) · [日本語](https://wavi.hrkmtsmt.dev)

<img src=".github/screenshot.png" alt="Wavi showing a JSON file, with its size and line count in the status bar" width="800">

</div>

## Why Wavi

You downloaded a JSON payload, or someone pasted a stack trace in chat. You want to look at it, maybe copy it somewhere, and move on. Opening a full editor or IDE for that is too much; Wavi shows you the text, its size and its line count, and stays out of the way.

- **Drop or paste.** Drag a file onto the window, or press ⌘V to paste into an empty tab.
- **Size and line count at a glance.** The status bar tells you what you are looking at before you scroll.
- **Copy it all in one click.** Or press ⌘⇧C.
- **Nothing extra.** No line numbers, no syntax highlighting, no previews, no project sidebar.

## Features

| | |
| --- | --- |
| Tabs | Open several files in one window; `wv a.json b.log` opens each in its own tab. |
| Encodings | Detects UTF-8, UTF-16, Shift_JIS and EUC-JP, keeps the line ending, and saves back in the original encoding. Binary files are refused instead of shown as garbage. |
| Large files | Opens files over 20 MB read-only, and doesn’t open files over 512 MB. |
| Find | ⌘F for a plain, case-insensitive search that stays responsive on large files. |
| Vim keys | Optional. Motions, operators, text objects, visual mode and `.` repeat. |
| Full-width spaces | Optionally shown as `□`, so stray `　` in Japanese text stand out. |
| Appearance | Light, dark or automatic, in a Liquid Glass window. |
| Language | Japanese and English UI. |
| Default app | Make Wavi the default for the text types you choose, from Settings. |

## Install

Wavi needs macOS 26 or later on a Mac with Apple silicon.

1. Download [`Wavi.dmg`](https://github.com/hrkmtsmt/wavi/releases/latest/download/Wavi.dmg) from the latest release.
2. Open it and drag Wavi onto the Applications folder in the window that appears.

Wavi is signed with an Apple Developer ID and notarized by Apple.

It checks GitHub for a new version once a day and installs it when you quit. That is the only time it goes online, and you can turn it off in Settings.

Each release also lists `Wavi.dmg.sha256` to check the download.

> [!IMPORTANT]
> Wavi is free. The only official downloads are the [releases in this repository](https://github.com/hrkmtsmt/wavi/releases), linked from [wavi.hrkmtsmt.dev](https://wavi.hrkmtsmt.dev/en/). A copy sold or offered anywhere else, including app stores, is not made by the Wavi author.

## Usage

| Keys | Action |
| --- | --- |
| ⌘O | Open a file |
| ⌘N | New tab |
| ⌘V | Paste |
| ⌘⇧C | Copy all |
| ⌘F | Find |
| ⌘W | Close the tab |
| ⌘, | Settings |

### From the terminal

Open the help panel with the `?` button in the status bar and press **Install the wv command**. It links `/usr/local/bin/wv` to a script inside the app.

```sh
wv ./webhook-event.json      # open a file, in a new tab if Wavi is running
wv a.json b.log              # open several files
wv                           # bring Wavi to the front
```

## License

- The code and everything else in this repository: [MIT](LICENSE).
- The Wavi icon and logo (`app/Sources/AppIcon.icon/` and `web/src/assets/logo.svg`): [CC BY 4.0](LICENSE-ASSETS). Use them freely with credit.
- The bundled fonts, JetBrains Mono and Gen Jyuu Gothic: the SIL Open Font License, in [app/Sources/Resources/Licenses/](app/Sources/Resources/Licenses/).
- [Sparkle](https://sparkle-project.org), which updates the app: the MIT License, in the same folder.

### The name

The licenses above cover the code and the artwork, not the name. “Wavi” is the name of this app by hrkmtsmt, and neither license grants the right to use it. If you distribute a fork or a build of your own, give it a different name, and do not present it as Wavi or as made by the Wavi author. Please also give it a different icon, so that people can tell it apart from Wavi.

<div align="center">
<sub>Wavi: say “wabi” or “wavy”.</sub>
</div>
