// Copy shared between pages (and the JSON-LD built from it).

export type Faq = { q: string; a: string[] };

/** Landing-page FAQ. Plain text so the same words go into the FAQPage JSON-LD. */
export const faq: Faq[] = [
  {
    q: "Can I run multiple Claude Desktop accounts on one Mac at the same time?",
    a: [
      "Yes. Multi Claude creates a separate Claude Desktop instance for each account. Every instance has its own sign-in, chats, settings and Cowork sessions, they all run at the same time, and each one has its own coloured, numbered Dock icon. Your regular Claude stays exactly as it is.",
    ],
  },
  {
    q: "How do I switch between Claude accounts without logging out?",
    a: [
      "Claude Desktop can switch between an individual account and a Team or Enterprise account that use the same email: click your initials in the bottom-left corner and pick the account. For accounts with different email addresses, Anthropic's help centre says to log out and log in with the other address.",
      "With Multi Claude you don't switch at all: each account stays signed in to its own instance, and you click the Dock icon of the one you want.",
    ],
  },
  {
    q: "How do I run two Claude accounts on my Mac, one for work and one personal?",
    a: [
      "Install Multi Claude, click New Instance, call it Claude Work, give it a colour and the number 2, and click Create. Open it and click Sign In… to sign in with your work account. Your regular Claude keeps your personal account, and both run side by side. The step-by-step guide is at multi-claude.sisara.in/guides/run-multiple-claude-accounts-on-mac.",
    ],
  },
  {
    q: "Is Multi Claude made by Anthropic?",
    a: [
      "No. Multi Claude is an independent open-source tool for Claude Desktop, written by Hitesh Sisara. It is not affiliated with, endorsed by or sponsored by Anthropic. “Claude” is a trademark of Anthropic, PBC.",
    ],
  },
  {
    q: "Does Multi Claude modify Claude.app?",
    a: [
      "No. Each instance runs from a private APFS clone of the installed Claude.app. The clone is never patched or re-signed, so Claude's code signature and keychain access stay its own, and /Applications/Claude.app is left alone.",
      "The one exception is Safe updates, which is off until you turn it on: it installs the update Claude itself downloaded, using Claude's own installer.",
    ],
  },
  {
    q: "Why not just run open -n with --user-data-dir?",
    a: [
      "That one-liner does give you a second, separate profile. But every copy shows the same Claude icon in the Dock, the regular Claude icon may bring the wrong window forward because all copies run from the same path, and Google or email sign-in links go back to your main Claude. Multi Claude runs each instance from its own clone with its own icon, and hands the sign-in link to the instance that asked.",
    ],
  },
  {
    q: "Can an instance use an Anthropic API key or a gateway instead of a Claude account?",
    a: [
      "Yes. Choose “Connect with: API key” when you create or edit an instance. Leave Base URL blank for Anthropic's API, or enter any Anthropic-compatible gateway, then the key, how the gateway expects it (x-api-key or Authorization: Bearer), and optionally the model ids and extra headers.",
      "Test Connection asks the API for its model list, so it costs no tokens. The first time the instance starts, Claude seals the key with the macOS keychain.",
    ],
  },
  {
    q: "How do I back up Claude Desktop?",
    a: [
      "Multi Claude backs up your main Claude and every instance when it quits and, once you turn it on, in a nightly round between 2 and 3 AM that includes open instances (they are copied from an instant APFS clone, so nothing is closed). If the Mac was asleep, the round runs when it wakes and retries every 30 minutes until it succeeds.",
      "Backups stay on your Mac, and you can also upload them, encrypted with AES-256-GCM using your passphrase, to any S3-compatible storage: AWS S3, Cloudflare R2, Backblaze B2, Wasabi or MinIO.",
    ],
  },
  {
    q: "What are the alternatives to Multi Claude?",
    a: [
      "Parall (a paid Mac App Store app for running copies of any app), and free open-source projects such as claude-desktop-profiles, claude-multi-desktop, claude-multiprofile, claude-fix and DoppelDock. Several are simpler, a single script for example. Multi Claude adds sign-in routing, API instances, backups to S3 and safe updates. See the comparison at multi-claude.sisara.in/alternatives.",
    ],
  },
  {
    q: "Does Multi Claude collect any data?",
    a: [
      "No. There is no telemetry, no analytics and no account. Multi Claude itself sends nothing anywhere, except backups you choose to upload to your own bucket and profiles you choose to copy to your own second Mac. Each Claude instance talks to Anthropic, or to the gateway you set, just as Claude Desktop always does.",
    ],
  },
  {
    q: "Why does macOS say Multi Claude can't be opened?",
    a: [
      "Multi Claude is ad-hoc signed and not notarized by Apple, so Gatekeeper stops the first open. Control-click (or right-click) Multi Claude in Applications, choose Open, then click Open again. On recent macOS versions, if there is no Open button, go to System Settings → Privacy & Security and click Open Anyway. You only need to do this once.",
    ],
  },
  {
    q: "Do instances get Claude updates?",
    a: [
      "Yes. Your regular Claude finds and installs updates as usual. Instances have update checks turned off and start from the installed version every time they open, so they are always current after a restart. Health shows which open instances still run an older version.",
    ],
  },
  {
    q: "Which Macs does Multi Claude run on?",
    a: [
      "macOS 14 Sonoma or later, on Apple silicon or Intel, with Claude Desktop installed in /Applications. Claude.app and your home folder should be on the same APFS volume, which is the normal setup.",
    ],
  },
  {
    q: "Is Multi Claude free?",
    a: ["Yes. Multi Claude is free and open source under the MIT licence, with no paid tier and no sign-up."],
  },
  {
    q: "Is Multi Claude the same app as Seatbay?",
    a: [
      "Yes. Version 1.0 was released as Seatbay; from 1.1 the app is called Multi Claude again. A Seatbay install is picked up automatically: its data in ~/Library/Application Support/Seatbay keeps being used, the instance apps are rebuilt and the old backup agent is replaced. Delete Seatbay.app afterwards.",
    ],
  },
];

/** FAQ items as plain question/answer pairs, for FAQPage JSON-LD. */
export function faqToText(items: Faq[]) {
  return items.map((f) => ({ q: f.q, text: f.a.join(" ") }));
}

export const faqText = faqToText(faq);

/** Colours an instance can use (from the app). */
export const colours = [
  "Blue",
  "Green",
  "Purple",
  "Pink",
  "Teal",
  "Red",
  "Amber",
  "Indigo",
  "Brown",
  "Graphite",
  "Black",
  "Orange",
] as const;

export type CliEntry = { cmd: string; what: string };
export type CliGroup = { title: string; id: string; entries: CliEntry[] };

/** The command-line reference. Every command is run as "$S" <args>, with S set to the binary path. */
export const cli: CliGroup[] = [
  {
    title: "Instances",
    id: "cli-instances",
    entries: [
      { cmd: `--create-instance "Claude Work" Blue 2 WORK`, what: "Create an instance: name, colour, number and an optional label." },
      { cmd: `--list`, what: "List the instances." },
      { cmd: `--import-profiles profiles.json`, what: "Create instances from a JSON array of profiles (names, colours, numbers, labels)." },
      { cmd: `--render-preview /tmp/icon.png Green 3 colorAndNumber WORK`, what: "Render an icon preview to a PNG without creating anything." },
    ],
  },
  {
    title: "Health and permissions",
    id: "cli-health",
    entries: [
      { cmd: `--health`, what: "One line per Claude: state, memory, CPU and sign-in." },
      { cmd: `--bypass-default on`, what: "Start new Claude Code sessions in Bypass permissions (or off / status)." },
    ],
  },
  {
    title: "Backups and S3",
    id: "cli-backups",
    entries: [
      { cmd: `--backup all`, what: "Back up every Claude, or main / an instance name. --force skips the 6-hour rule." },
      { cmd: `--list-backups`, what: "List local backups." },
      { cmd: `--restore-snapshot <snapshot id> <main|name>`, what: "Restore a backup into the main Claude or an instance." },
      { cmd: `--backup-round`, what: "Run the nightly round now: every Claude, then upload." },
      { cmd: `--backup-schedule status`, what: "Show the nightly schedule; also on, off, hour 2 and install." },
      { cmd: `--configure-s3 < s3.json`, what: "Set endpoint, region, bucket, prefix, keys and passphrase." },
      { cmd: `--s3-test`, what: "Check the bucket (write, read, delete, list)." },
      { cmd: `--s3-list`, what: "List the backups in the bucket." },
      { cmd: `--s3-upload <snapshot id>`, what: "Upload one backup." },
      { cmd: `--s3-download <machine/target/snapshot> <out.tar.gz>`, what: "Download one backup from the bucket to a file." },
    ],
  },
  {
    title: "API instances",
    id: "cli-api",
    entries: [
      { cmd: `--configure-api "Claude Work" < api.json`, what: "Connect an instance to an API key or gateway." },
      { cmd: `--configure-api "Claude Work" account`, what: "Switch it back to a Claude account." },
      { cmd: `--api-status "Claude Work"`, what: "Show the endpoint, key state, models and header names." },
      { cmd: `--api-test "Claude Work"`, what: "Test the connection (a key Claude has sealed can't be tested)." },
    ],
  },
  {
    title: "Updates and restarts",
    id: "cli-updates",
    entries: [
      { cmd: `--update-status`, what: "Show the installed Claude, a downloaded update waiting to install, and the version kept for Roll Back." },
      { cmd: `--update-all`, what: "Run the safe-update round." },
      { cmd: `--restart-all`, what: "The same round without an update." },
      { cmd: `--restart-all --only "Claude Work,Claude Dev"`, what: "Restart just those instances; a waiting update stays for a full round." },
    ],
  },
  {
    title: "Other Mac",
    id: "cli-other-mac",
    entries: [
      { cmd: `--other-mac-status user@host`, what: "Check macOS, Claude, Multi Claude and the instances on the other Mac over SSH." },
      { cmd: `--copy-profiles user@host all`, what: `Install this build of Multi Claude there if needed, then copy profiles: all, or "Name,Name".` },
    ],
  },
];
