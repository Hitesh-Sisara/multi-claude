// The guides: one entry per page under /guides. The index page, the sitemap, llms.txt and the
// "related guides" lists all read this list, so a new guide only needs an entry here and its page.

export type Guide = {
  slug: string;
  /** The page's <title> and H1. */
  title: string;
  /** Short name for cards, breadcrumbs and link lists. */
  short: string;
  description: string;
  /** ISO date of the last real change to the page. */
  updated: string;
};

export const guides: Guide[] = [
  {
    slug: "run-multiple-claude-accounts-on-mac",
    title: "How to run multiple Claude accounts on a Mac at the same time",
    short: "Run multiple Claude accounts on a Mac",
    description:
      "Use your personal, work and client Claude accounts side by side in Claude Desktop on macOS, each in its own window with its own Dock icon, without signing out.",
    updated: "2026-12-08",
  },
  {
    slug: "claude-desktop-api-key-gateway",
    title: "Use Claude Desktop with an API key or an LLM gateway",
    short: "Claude Desktop with an API key or gateway",
    description:
      "Run Claude Desktop on an Anthropic API key or an LLM gateway instead of a Claude account, next to your normal subscription, with a free connection test.",
    updated: "2026-12-08",
  },
  {
    slug: "back-up-claude-desktop",
    title: "How to back up Claude Desktop on a Mac (and restore it)",
    short: "Back up and restore Claude Desktop",
    description:
      "What Claude Desktop keeps on your Mac, how to back it up by hand, and how to get automatic nightly backups with encrypted copies in S3 or R2.",
    updated: "2026-12-08",
  },
  {
    slug: "claude-desktop-user-data-dir",
    title: "Claude Desktop and --user-data-dir: how it works and where it falls short",
    short: "Claude Desktop --user-data-dir explained",
    description:
      "How Claude Desktop's --user-data-dir flag gives you a second profile, why open -n alone mixes up Dock icons and sign-in links, and how to fix both.",
    updated: "2026-12-08",
  },
];

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}

export function guideBySlug(slug: string): Guide {
  const g = guides.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
}
