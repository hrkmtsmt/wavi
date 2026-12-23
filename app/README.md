# Wavi for macOS

A light text viewer and editor for macOS — for when opening an editor is too much.

- Drop a file or paste text, see its size and line count at a glance, copy it all in one click.
- No line numbers, no syntax highlighting, no previews.
- macOS 26 or later, on a Mac with Apple silicon.

## Install

1. Download `Wavi.dmg` from the [latest release](https://github.com/hrkmtsmt/wavi/releases/latest).
2. Double-click it, then drag Wavi onto the Applications folder in the window that appears.

Each release also lists `Wavi.dmg.sha256`; compare it with `shasum -a 256 Wavi.dmg` to check the download.

## Build

Run these in this folder (`app/`):

```sh
brew install xcodegen
xcodegen generate
xcodebuild -project Wavi.xcodeproj -scheme Wavi build
```

Run the tests with `xcodebuild -project Wavi.xcodeproj -scheme Wavi test`.

## Checks

CI (`.github/workflows/app.yml`) runs these on pull requests that change `app/`. Run them in this folder before pushing:

```sh
swift format lint --strict --recursive Sources Tests    # layout (.swift-format)
swiftlint lint --strict                                 # code patterns (.swiftlint.yml)
xcodebuild -project Wavi.xcodeproj -scheme Wavi test SWIFT_TREAT_WARNINGS_AS_ERRORS=YES
```

`swift format format -i --recursive Sources Tests` fixes layout in place. swift-format ships with Xcode; install SwiftLint with `brew install swiftlint`.

## Release

Pull requests are rebase-merged, and each one becomes at most one release. On each push to `main`, `.github/workflows/release.yml` reads the [Conventional Commits](https://www.conventionalcommits.org/) that changed `app/` since the last `vX.Y.Z` tag and applies the largest [semantic version](https://semver.org/) bump among them, once:

| Commit | Release |
| --- | --- |
| `BREAKING CHANGE:` footer, or `!` after the type (`feat!:`) | major |
| `release:` | major, on purpose — for example 0.x → 1.0.0 |
| `feat:` | minor |
| `fix:`, `security:` | patch |
| anything else (`chore:`, `docs:`, `refactor:`, …) | none |

`release:` is not a Conventional Commits type. It lets a major version ship without a breaking change.

The workflow then builds the app, signs it with a Developer ID, has Apple notarize it, and publishes a GitHub prerelease with `Wavi.dmg`, `Wavi.zip` and `appcast.xml`, tagging the commit. Commits that only change the website or repo tooling never version the app. `scripts/next-version.sh` (at the repo root) prints the version it would pick; `scripts/test-next-version.sh` checks these rules. Pushing a `vX.Y.Z` tag by hand also publishes that version.

The release notes are generated from pull request titles, which include website changes. After a release, add one or two sentences at the top that say what changed for someone using the app: `gh release edit vX.Y.Z --notes-file notes.md`, with the generated notes kept below.

### Promote a release

A new release is a prerelease, and nobody is offered it yet. Download its `Wavi.dmg`, try it, then make it the latest:

```sh
gh release edit vX.Y.Z --prerelease=false --latest
```

From then on the website downloads it, and every installed Wavi with automatic updates on installs it within about a day. There is no taking it back: an update only goes up, so fix a bad release with a newer one.

### Automatic updates

Wavi updates itself with [Sparkle](https://sparkle-project.org/documentation/), which reads `appcast.xml` from the latest release. Only releases carry the public key that turns the updater on, so local builds never update themselves.

Set the key up once, with the tools Xcode downloads along with the package. `generate_keys` keeps the private key in the login keychain and prints the public one, which goes into `SPARKLE_PUBLIC_KEY` in `.github/workflows/release.yml`:

```sh
bin=build/DerivedData/SourcePackages/artifacts/sparkle/Sparkle/bin    # after a build with -derivedDataPath build/DerivedData
$bin/generate_keys
$bin/generate_keys -x sparkle-private-key && gh secret set SPARKLE_PRIVATE_KEY < sparkle-private-key; rm sparkle-private-key
```

Keep a backup of the private key somewhere safe, such as a password manager.

### Secrets

Signing and notarization need these repository secrets. Without them the release fails before anything is published.

| Secret | Contents |
| --- | --- |
| `APPLE_CERTIFICATE_P12_BASE64` | The Developer ID Application certificate and its private key, exported as `.p12`, in Base64 |
| `APPLE_CERTIFICATE_PASSWORD` | The password of the `.p12` |
| `APPLE_API_KEY_P8` | The App Store Connect API team key (`.p8`), as is |
| `APPLE_API_KEY_ID` | Its key ID |
| `APPLE_API_ISSUER_ID` | Its issuer ID |
| `SPARKLE_PRIVATE_KEY` | The private key that signs updates, exported by `generate_keys -x` |

Local builds stay ad-hoc signed and need none of this.

### The disk image

`Installer/` makes `Wavi.dmg`, whose window asks to drag Wavi to Applications. `settings.py` places the icons and `background.swift` draws the arrow between them. To see a change, build the app in Release and run (needs `brew install uv`):

```sh
./Installer/make-dmg.sh path/to/Wavi.app build/Wavi.dmg && open build/Wavi.dmg
```

After changing `Installer/requirements.in`, run `uv pip compile Installer/requirements.in --python-version 3.11 --generate-hashes --no-header -o Installer/requirements.txt`.

## The `wv` command

Open the help panel (`?`) and press "Install the wv command". It links `/usr/local/bin/wv` to the script inside the app. Then:

```sh
wv ./file.txt
```

## Layout

| Folder | Contents |
| --- | --- |
| `Sources/Tokens` | Design tokens (spacing, radii, colors, glass levels, type) |
| `Sources/Components` | Generic components: GlassSurface, RoundButton, PillButton, Chip, PillGroup, Tab, Switch, KeyRow, InfoItem, Panel, Overlay |
| `Sources/Features` | TabBar, StatusBar, HelpPanel, SettingsPanel, DropOverlay, Editor |
| `Sources/Window` | DocumentWindow, the only window |
| `Sources/Model` | Documents, encoding detection, settings, UI strings |
| `Sources/Services` | `wv` installation, default-app settings and automatic updates |

## Fonts

JetBrains Mono and Gen Jyuu Gothic Monospace are bundled under the SIL Open Font License 1.1. The license texts ship in `Sources/Resources/Licenses`.

## Libraries

Sparkle is bundled under the MIT License. Its license text ships in the same folder.
