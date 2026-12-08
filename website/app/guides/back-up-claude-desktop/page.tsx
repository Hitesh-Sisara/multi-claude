import type { ReactNode } from "react";
import { Code } from "@/components/Code";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, GetApp, PageHero, Related } from "@/components/Page";
import { type Faq, faqToText } from "@/lib/content";
import { guideBySlug, guidePath } from "@/lib/guides";
import { articleLd, faqLd, howToLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const guide = guideBySlug("back-up-claude-desktop");
const path = guidePath(guide.slug);
const published = "2026-12-08";

export const metadata = pageMeta({
  path,
  title: guide.title,
  description: guide.description,
  article: { published, modified: guide.updated },
});

type Step = { id: string; name: string; text: string; body: ReactNode };

const steps: Step[] = [
  {
    id: "step-install",
    name: "Install Multi Claude",
    text: "Install Multi Claude. It backs up your main Claude even if you never create an instance.",
    body: (
      <p>
        <a href={site.download}>Download Multi Claude</a> and move it to <code>/Applications</code>. You don't need any
        instances: it backs up your main Claude on its own, and every instance you add later.
      </p>
    ),
  },
  {
    id: "step-nightly",
    name: "Turn on nightly backups",
    text: "Say yes when Multi Claude asks about nightly backups, or run --backup-schedule on. Pick the hour; the default window is 2 to 3 AM.",
    body: (
      <>
        <p>
          Multi Claude asks once whether to turn on nightly backups; say yes. Every night, by default between 2 and 3
          AM, each Claude that changed is backed up, open ones included: the folder is cloned in a fraction of a second
          and the clone is archived, so nothing is closed. A launchd agent runs the round, so the app doesn't need to
          be open, and if the Mac was asleep the round runs when it wakes and retries every 30 minutes until it
          succeeds.
        </p>
        <Code
          code={`S="${site.binary}"
"$S" --backup-schedule on
"$S" --backup-schedule hour 3    # move the window to 3–4 AM`}
        />
      </>
    ),
  },
  {
    id: "step-s3",
    name: "Add an S3 or R2 bucket (optional)",
    text: "In the Backups tab, enter the endpoint, region, bucket, prefix, access key, secret and a passphrase, then test the connection. Backups are encrypted with AES-256-GCM before upload.",
    body: (
      <p>
        For a copy off the Mac, open the <strong>Backups</strong> tab and enter an S3-compatible bucket: AWS S3,
        Cloudflare R2, Backblaze B2, Wasabi or MinIO. Add a passphrase (typed twice) and click test; it writes, reads,
        lists and deletes a small object. Every backup is encrypted on your Mac with AES-256-GCM before it leaves, with
        a key derived from the passphrase (PBKDF2-HMAC-SHA256, 600,000 rounds, a random salt per file). The{" "}
        <a href="/docs#s3">docs</a> list the endpoint and region for each provider.
      </p>
    ),
  },
  {
    id: "step-check",
    name: "Check that it works",
    text: "Click Back Up Everything Now once, then look at the Backups tab or run --list-backups and --backup-schedule status.",
    body: (
      <>
        <p>
          Click <strong>Back Up Everything Now</strong> once and look at the list. Multi Claude also warns you when no
          round has completed for 36 hours.
        </p>
        <Code
          code={`"$S" --backup-round              # every Claude, then upload
"$S" --list-backups
"$S" --backup-schedule status     # last round, and whether one is due`}
        />
      </>
    ),
  },
  {
    id: "step-restore",
    name: "Restore when you need to",
    text: "Pick a backup in the Backups tab. The current folder is backed up first and moved to the Trash, so the restore can be undone. Or restore a bucket backup as a new instance.",
    body: (
      <p>
        Pick a backup in the <strong>Backups</strong> tab. The current folder is backed up first and moved to the
        Trash, so a restore can be undone. <strong>Restore as a New Instance</strong> brings back a backup from your
        bucket, for example one made on another Mac or of an instance you deleted, as a fresh instance.
      </p>
    ),
  },
];

const faq: Faq[] = [
  {
    q: "Where does Claude Desktop store its data on a Mac?",
    a: [
      "In ~/Library/Application Support/Claude, or Claude-3p when it runs on an API key or another third-party provider. Logs are in ~/Library/Logs/Claude. Multi Claude instances keep theirs in ~/Library/Application Support/MultiClaude/Instances.",
    ],
  },
  {
    q: "Are my Claude chats saved on my Mac?",
    a: [
      "With a Claude account, conversations are stored by Anthropic and come back when you sign in on any device. The local folder holds the sign-in, settings, MCP configuration and local session data. On third-party inference (an API key, gateway or cloud provider), Anthropic's documentation says conversations are stored on the local disk, so backing up that folder matters more.",
    ],
  },
  {
    q: "Can I move my Claude Desktop setup to a new Mac with a backup?",
    a: [
      "Mostly. Restore a bucket backup on the new Mac with the same passphrase, as an instance. Sessions, settings and MCP configuration come back; the sign-in is tied to the old Mac's keychain, so you sign in again. Profiles (names, colours, numbers, labels) can also be copied over SSH.",
    ],
  },
  {
    q: "How big is a backup?",
    a: [
      "Usually a few MB, because caches and things that download again are left out. The last 10 per Claude stay on the Mac. Uploads over 4.5 GB stay local.",
    ],
  },
  {
    q: "Is a Claude Desktop backup sensitive?",
    a: [
      "Yes. It contains sign-in data, so treat the backup folder and the bucket like passwords. Uploaded copies are encrypted with your passphrase; keep the passphrase somewhere safe, because without it they can't be decrypted.",
    ],
  },
];

export default function Guide() {
  return (
    <>
      <JsonLd
        data={articleLd({ path, title: guide.title, description: guide.description, published, modified: guide.updated })}
      />
      <JsonLd
        data={howToLd({
          path,
          name: "Set up automatic Claude Desktop backups on a Mac",
          description:
            "Back up Claude Desktop and every Multi Claude instance on quit and every night, with optional encrypted copies in S3-compatible storage.",
          totalTime: "PT10M",
          supply: ["Claude Desktop in /Applications", "Optional: an S3, R2, B2, Wasabi or MinIO bucket"],
          tool: ["Multi Claude"],
          steps: steps.map(({ id, name, text }) => ({ id, name, text })),
        })}
      />
      <JsonLd data={faqLd(faqToText(faq))} />
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.short, path },
        ]}
        title={guide.title}
        lede="Claude Desktop has no backup button. Here's what it keeps on your Mac, how to copy it by hand, and how to make backups happen every night on their own."
        meta={
          <>
            <span>Updated 8 December 2026</span>
            <span>10 minutes</span>
          </>
        }
      />
      <div className="wrap guide">
        <article className="prose">
          <div className="tldr">
            <p>
              <strong>Short answer</strong>
              Back up <code>~/Library/Application Support/Claude</code> while Claude is closed, without its caches. Or let{" "}
              <a href="/">Multi Claude</a> do it on every quit and every night, open Claudes included, with optional
              encrypted copies in S3 or R2.
            </p>
          </div>

          <h2 id="what">What Claude Desktop keeps on your Mac</h2>
          <p>
            Claude Desktop is an Electron app, and everything it stores locally sits in one folder:{" "}
            <code>~/Library/Application Support/Claude</code>, or <code>Claude-3p</code> when it runs on{" "}
            <a href={guidePath("claude-desktop-api-key-gateway")}>third-party inference</a>. That folder holds:
          </p>
          <ul>
            <li>the sign-in (cookies and local storage), so losing it means signing in again;</li>
            <li>
              settings and the MCP server configuration (<code>claude_desktop_config.json</code>);
            </li>
            <li>local session data for Cowork and Code;</li>
            <li>
              and a lot that isn't worth keeping: <code>Cache</code>, <code>Code Cache</code>, GPU caches,{" "}
              <code>Logs</code>, <code>vm_bundles</code> (the Cowork virtual machine) and <code>claude-code</code>, all
              of which download or rebuild themselves.
            </li>
          </ul>
          <p>
            Without the caches a backup is usually a few MB. With a Claude account, your conversations themselves are
            stored by Anthropic; on third-party inference they live in this folder.
          </p>

          <h2 id="by-hand">Back it up by hand</h2>
          <p>
            Quit Claude first. A copy taken while it runs is like the folder after a power cut: usually fine, but the
            session that was running may lose its last few seconds. Then archive the folder without the caches:
          </p>
          <Code
            code={`osascript -e 'quit app "Claude"'
cd ~/Library/"Application Support"
tar -czf ~/claude-backup-$(date +%Y%m%d).tar.gz \\
  --exclude Cache --exclude "Code Cache" --exclude GPUCache \\
  --exclude Logs --exclude vm_bundles --exclude claude-code \\
  Claude`}
          />
          <p>
            To restore, quit Claude, move the current <code>Claude</code> folder to the Trash and unpack the archive in
            the same place. Time Machine also copies this folder if you use it, but on its own schedule and usually while
            Claude is running, so treat it as a fallback. A manual archive is easy to forget, and it covers one Claude
            only.
          </p>

          <h2 id="automatic">Automatic backups with Multi Claude</h2>
          <p>
            Multi Claude backs up your main Claude and every instance each time one quits (at most once every 6 hours
            each), before a safe update, when an idle instance is put to sleep, and in a nightly round once you turn it
            on.
          </p>
          <ol className="howto">
            {steps.map((s) => (
              <li key={s.id} id={s.id}>
                <h3>{s.name}</h3>
                {s.body}
              </li>
            ))}
          </ol>

          <GetApp />

          <div className="callout callout-warn">
            <p>
              <strong>Keep the passphrase somewhere safe.</strong> Without it, uploaded backups can't be decrypted. The
              bucket keys and passphrase are stored in <code>secrets.json</code> (mode 0600) next to Multi Claude's
              settings, not in the Keychain.
            </p>
          </div>

          <h2 id="faq">FAQ</h2>
          <FaqList items={faq} />

          <Related current={guide.slug} />
        </article>
      </div>
    </>
  );
}
