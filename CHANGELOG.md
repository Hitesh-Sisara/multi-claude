# Changelog

All notable changes to Multi Claude are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed
- An instance name with a line break in it (easy to paste by accident) made Claude stop at startup with
  "A JavaScript error occurred in the main process". Such names are now refused, and an instance that
  already has one gets an app name without line breaks.

## [1.1.0] - 2026-12-08

### Changed
- The project is called **Multi Claude** again (it was published as Seatbay in 1.0). The repository is
  now github.com/Hitesh-Sisara/multi-claude (old links redirect) and the website
  https://multi-claude.sisara.in (seatbay.sisara.in redirects there).
- The app is `Multi Claude.app` with the original identifiers: data in
  `~/Library/Application Support/MultiClaude`, bundle ids `com.multiclaude.*`, nightly agent
  `com.multiclaude.backup`, release download `MultiClaude.zip`.

### Upgrading
- Seatbay 1.0 installs are picked up automatically: their data folder stays in use, instance apps are
  rebuilt, and the Seatbay backup agent is replaced. Delete `Seatbay.app` afterwards.

### Added
- Website: guides for running multiple Claude accounts, API-key and gateway instances, backups and
  `--user-data-dir`, a comparison with similar tools, and llms.txt.

## [1.0.0] - 2026-11-19

First public release, published as "Seatbay".

### Added
- Instances: several Claude Desktop apps side by side, each with its own account, data folder and
  private APFS copy of Claude, so the regular Claude icon keeps opening your main Claude.
- Coloured, numbered Dock icons with an optional label strip and an `API` tag for API instances.
- Sign-in relay: sign an instance in without quitting the others.
- API instances: Anthropic API key or any Anthropic-compatible gateway, with a free connection test.
- Backups on quit and a nightly round (02:00–03:00 by default) that also backs up open Claudes,
  catches up after sleep, and retries failed uploads; encrypted upload to S3-compatible storage;
  restore and restore as a new instance.
- Safe updates with signature check and roll back, Health, Sleep idle instances, copy to another Mac,
  bypass-permissions default, and a full command line.
- Unit tests, CI, release automation and the website at https://multi-claude.sisara.in.

[Unreleased]: https://github.com/Hitesh-Sisara/multi-claude/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/Hitesh-Sisara/multi-claude/releases/tag/v1.1.0
[1.0.0]: https://github.com/Hitesh-Sisara/multi-claude/releases/tag/v1.0.0
