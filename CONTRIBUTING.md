# Contributing to Wavi

Wavi is maintained by [@hrkmtsmt](https://github.com/hrkmtsmt) alone, and pull requests are not accepted. Bug reports and ideas are welcome as [issues](https://github.com/hrkmtsmt/wavi/issues). You are free to fork it under the [license](README.md#license), with a [name of your own](README.md#the-name).

The rest of this file explains how the repository is put together, for the maintainer and for anyone reading or forking the code.

## Repository

The repository holds the app, its website and the release tooling.

| Folder | Contents |
| --- | --- |
| [`app/`](app/) | The macOS app (Swift, SwiftUI and AppKit). Build, checks and releases are in [app/README.md](app/README.md). |
| [`web/`](web/) | The website (Astro and React, static, Japanese and English) at [wavi.hrkmtsmt.dev](https://wavi.hrkmtsmt.dev), served by Cloudflare. See [web/README.md](web/README.md). |
| [`scripts/`](scripts/) | Repo tooling, such as picking the app's next version from commits. |
| [`.github/workflows/`](.github/workflows/) | `app.yml`, `web.yml` and `scripts.yml` run only when their folder changes; `web.yml` deploys the site from `main`, and `release.yml` publishes the app. |

## Build the app

```sh
cd app
brew install xcodegen
xcodegen generate
xcodebuild -project Wavi.xcodeproj -scheme Wavi build
```

The checks CI runs, and how to run them locally, are in [app/README.md](app/README.md#checks).

## Commits and releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org/). Only commits that change `app/` decide the app's version, as described in [app/README.md](app/README.md#release).
