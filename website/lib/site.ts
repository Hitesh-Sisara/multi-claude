// Site-wide values. Change them here, not in components.

export const site = {
  name: "Multi Claude",
  /** The name the app had in its 1.0 release. Kept for search, JSON-LD and the upgrade notes. */
  formerName: "Seatbay",
  url: "https://multi-claude.sisara.in",
  /** The old domain. proxy.ts sends every request on it here with a 301. */
  legacyHost: "seatbay.sisara.in",
  tagline: "Run multiple Claude Desktop accounts on one Mac.",
  description:
    "Multi Claude is a free, open-source macOS app that runs several Claude Desktop instances side by side, each signed in to its own Claude account or an API key, with its own coloured, numbered Dock icon.",
  version: "1.1.0",
  repo: "https://github.com/Hitesh-Sisara/multi-claude",
  releases: "https://github.com/Hitesh-Sisara/multi-claude/releases",
  download: "https://github.com/Hitesh-Sisara/multi-claude/releases/latest/download/MultiClaude.zip",
  checksum: "https://github.com/Hitesh-Sisara/multi-claude/releases/latest/download/MultiClaude.zip.sha256",
  license: "https://github.com/Hitesh-Sisara/multi-claude/blob/main/LICENSE",
  issues: "https://github.com/Hitesh-Sisara/multi-claude/issues",
  author: { name: "Hitesh Sisara", url: "https://sisara.in" },
  /** The installed app. */
  app: "/Applications/Multi Claude.app",
  /** Path of the command-line binary inside the installed app. It has a space, so always quote it. */
  binary: "/Applications/Multi Claude.app/Contents/MacOS/MultiClaude",
  /** Where the app keeps its data. */
  dataDir: "~/Library/Application Support/MultiClaude",
  /** The launchd agent that runs the nightly backup round. */
  backupAgent: "~/Library/LaunchAgents/com.multiclaude.backup.plist",
  /** Last content update, used by the sitemap and the "as of" notes. */
  updated: "2026-12-08",
} as const;

/**
 * IndexNow key. The same value is served as a plain-text file at /<key>.txt (public/), which is
 * how search engines check that a ping really comes from this site.
 */
export const indexNowKey = "75f0692108d4ac2c5cb186ea94945988";

export const nav = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/guides", label: "Guides" },
  { href: "/alternatives", label: "Alternatives" },
  { href: "/docs", label: "Docs" },
] as const;

export const disclaimer =
  "Multi Claude is an independent open-source tool for Claude Desktop. It is not affiliated with, endorsed by or sponsored by Anthropic. “Claude” is a trademark of Anthropic, PBC.";
