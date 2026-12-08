import type { ReactNode } from "react";
import { Code } from "@/components/Code";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, GetApp, PageHero, Related } from "@/components/Page";
import { type Faq, faqToText } from "@/lib/content";
import { guideBySlug, guidePath } from "@/lib/guides";
import { articleLd, faqLd, howToLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const guide = guideBySlug("run-multiple-claude-accounts-on-mac");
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
    text: "Download MultiClaude.zip from the latest GitHub release, unzip it and move Multi Claude.app to your Applications folder.",
    body: (
      <p>
        Download <a href={site.download}>MultiClaude.zip</a> from the <a href={site.releases}>latest release</a>, unzip
        it and move <strong>Multi Claude.app</strong> to <code>/Applications</code>. Claude Desktop itself must already
        be installed there; get it from <a href="https://claude.ai/download">claude.ai/download</a> if it isn't.
      </p>
    ),
  },
  {
    id: "step-first-open",
    name: "Open it the first time",
    text: "Control-click Multi Claude in Applications, choose Open, then click Open. If there is no Open button, go to System Settings, Privacy & Security, and click Open Anyway.",
    body: (
      <>
        <p>
          Multi Claude is ad-hoc signed and not notarized by Apple, so the first double-click is blocked.{" "}
          <strong>Control-click (or right-click) Multi Claude → Open</strong>, then click Open. On recent macOS versions
          with no Open button, go to <strong>System Settings → Privacy &amp; Security</strong> and click{" "}
          <strong>Open Anyway</strong>. Or, in Terminal:
        </p>
        <Code code={`xattr -dr com.apple.quarantine "${site.app}"`} />
      </>
    ),
  },
  {
    id: "step-create",
    name: "Create an instance for your second account",
    text: "Click New Instance, enter a name such as Claude Work, pick a number, a colour and an optional label such as WORK, leave Connect with set to Claude account, and click Create.",
    body: (
      <p>
        Click <strong>New Instance</strong>. Give it a name, for example <em>Claude Work</em> (that becomes the app's
        name), a number for the badge, a colour and, if you like, a label such as <code>WORK</code> drawn across the
        icon. Leave <strong>Connect with</strong> on <em>Claude account</em> and click <strong>Create</strong>. Multi
        Claude writes a small app, <code>~/Applications/Claude Work.app</code>, so Spotlight, Raycast, Alfred and
        Launchpad find it too.
      </p>
    ),
  },
  {
    id: "step-sign-in",
    name: "Sign in without quitting your main Claude",
    text: "Click Sign In… next to the instance and sign in with the other account. Multi Claude hands the claude:// sign-in link to that instance, so your main Claude can stay open. Allow the one-time macOS prompt that lets Multi Claude control Claude.",
    body: (
      <>
        <p>
          Click <strong>Sign In…</strong> next to the instance and sign in with the other account, by Google or by
          email. Those sign-ins finish with the browser opening a <code>claude://</code> link, which macOS would
          normally give to your main Claude. During Sign In…, Multi Claude catches that link and delivers it to the
          instance that asked, so you don't have to quit anything.
        </p>
        <p>
          The first time, macOS asks whether Multi Claude may control Claude. Allow it, or the link can't be
          delivered.
        </p>
      </>
    ),
  },
  {
    id: "step-dock",
    name: "Pin it to the Dock",
    text: "Drag the instance app from ~/Applications to the Dock. Don't use Keep in Dock on the running window.",
    body: (
      <p>
        Drag <code>Claude Work.app</code> from <code>~/Applications</code> to the Dock. Pin it from there rather than
        with “Keep in Dock” on the running window, which stores the path of a temporary copy and may show the wrong
        icon. The regular Claude icon keeps opening your main Claude.
      </p>
    ),
  },
  {
    id: "step-more",
    name: "Add more accounts",
    text: "Repeat for each further account, client or API key, each with its own number and colour.",
    body: (
      <p>
        Repeat for every other account: a client account, a second team, or an instance that runs on an{" "}
        <a href={guidePath("claude-desktop-api-key-gateway")}>API key or gateway</a> instead of a login. Each one gets
        its own number and colour, so you can tell them apart at a glance.
      </p>
    ),
  },
];

const faq: Faq[] = [
  {
    q: "Can I use my personal and my work Claude account at the same time on a Mac?",
    a: [
      "Yes. Keep one account in your regular Claude and sign the other in to a Multi Claude instance. Both stay open side by side, each with its own Dock icon, chats and settings.",
    ],
  },
  {
    q: "Does Claude Desktop have a built-in way to switch accounts?",
    a: [
      "Partly. If your individual account and a Team or Enterprise account use the same email, you can switch between them from your initials in the bottom-left corner. For accounts with different email addresses, Anthropic's help centre says to log out and log in with the other address. As of December 2026 there is no built-in way to have two such accounts open at once.",
    ],
  },
  {
    q: "Do the instances share chats, settings or MCP servers?",
    a: [
      "No. Each instance has its own data folder with its own sign-in, chats, settings, MCP servers and Claude Code sessions. One file is shared on purpose: the Claude Code user settings in ~/.claude/settings.json, which every Claude on the Mac reads.",
    ],
  },
  {
    q: "Do I need to quit my main Claude to sign in to another account?",
    a: [
      "Not with Multi Claude: Sign In… sends the claude:// sign-in link to the instance that asked. With a plain open -n launch or most other tools, you quit the other Claude windows while you sign in, because macOS sends the link to whichever Claude it picks.",
    ],
  },
  {
    q: "Does this work on Windows or Linux?",
    a: ["No. Multi Claude is a macOS app (macOS 14 or later, Apple silicon or Intel)."],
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
          name: guide.title,
          description: guide.description,
          totalTime: "PT5M",
          supply: ["A Mac with macOS 14 or later", "Claude Desktop in /Applications", "A second Claude account"],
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
        lede="Personal and work, or one account per client: give each its own Claude Desktop window and Dock icon, and stop signing out and back in."
        meta={
          <>
            <span>Updated 8 December 2026</span>
            <span>5 minutes</span>
            <span>macOS 14 or later</span>
          </>
        }
      />
      <div className="wrap guide">
        <article className="prose">
          <div className="tldr">
            <p>
              <strong>Short answer</strong>
              Claude Desktop keeps one account per data folder, so a second account needs a second copy of the app
              with its own folder. <a href="/">Multi Claude</a> makes those copies for you: install it, click{" "}
              <em>New Instance</em>, then <em>Sign In…</em>. Your main Claude stays as it is.
            </p>
          </div>

          <h2 id="why">Why Claude Desktop shows one account at a time</h2>
          <p>
            Claude Desktop stores its sign-in, cookies, settings and local session data in one folder,{" "}
            <code>~/Library/Application Support/Claude</code>. Its account menu can move between an individual account
            and a Team or Enterprise account that share an email address, but for accounts with different email
            addresses <a href="https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account">Anthropic's
            help centre</a> says to log out and log in again. Logging out ends that account's session in the app, so
            you can't keep both open.
          </p>
          <p>
            The way round it is a second Claude process with its own data folder. Claude Desktop is an Electron app and
            accepts Chromium's <code>--user-data-dir</code> flag, which is what every tool for this relies on. Started
            by hand, that gives you a second profile but also a few rough edges, explained in the{" "}
            <a href={guidePath("claude-desktop-user-data-dir")}>--user-data-dir guide</a>. Multi Claude adds what's
            missing: its own Dock icon per account, a sign-in that reaches the right window, and a regular Claude icon
            that still opens your main Claude.
          </p>

          <h2 id="before">Before you start</h2>
          <ul>
            <li>macOS 14 Sonoma or later, on Apple silicon or Intel.</li>
            <li>
              Claude Desktop installed in <code>/Applications</code>, on the same APFS volume as your home folder (the
              normal setup).
            </li>
            <li>The email addresses of the accounts you want to add. Nothing is shared between them.</li>
          </ul>

          <h2 id="steps">Step by step</h2>
          <ol className="howto">
            {steps.map((s) => (
              <li key={s.id} id={s.id}>
                <h3>{s.name}</h3>
                {s.body}
              </li>
            ))}
          </ol>

          <GetApp />

          <h2 id="day-to-day">Living with several accounts</h2>
          <p>
            Each instance is a full Claude Desktop with Chat, Cowork and Code, running from a private clone of the
            installed Claude.app. A few things are worth knowing:
          </p>
          <ul>
            <li>
              <strong>Updates follow your main Claude.</strong> Only the regular Claude checks for updates. Instances
              start from the installed version each time they open, so restart one after an update; Health shows which
              ones still run an older version.
            </li>
            <li>
              <strong>The menu bar still says “Claude”.</strong> The Dock icon is the instance's own, but the menu bar,
              Force Quit and Activity Monitor show Claude's name.
            </li>
            <li>
              <strong>Memory adds up.</strong> Every open instance is a whole Claude Desktop. Health lists memory and CPU
              per Claude, and <em>Sleep idle instances</em> can quit the ones you haven't used for 30 minutes, after a
              backup.
            </li>
            <li>
              <strong>Back them up.</strong> Multi Claude backs up every Claude when it quits and, if you turn it on,
              every night. See <a href={guidePath("back-up-claude-desktop")}>backing up Claude Desktop</a>.
            </li>
          </ul>
          <p>To script the setup, the same steps work from the command line:</p>
          <Code
            code={`S="${site.binary}"
"$S" --create-instance "Claude Work" Blue 2 WORK   # name, colour, number, label
open -a "Multi Claude" --args --sign-in "Claude Work"`}
          />

          <h2 id="other-ways">Other ways to do it</h2>
          <p>
            Multi Claude isn't the only option. A one-line <code>open -n</code> command works if you don't mind identical
            Dock icons, and there are free scripts, other open-source apps and the paid Parall app. The{" "}
            <a href="/alternatives">comparison page</a> lists what each one does, including where they are simpler.
          </p>

          <h2 id="faq">FAQ</h2>
          <FaqList items={faq} />

          <Related current={guide.slug} />
        </article>
      </div>
    </>
  );
}
