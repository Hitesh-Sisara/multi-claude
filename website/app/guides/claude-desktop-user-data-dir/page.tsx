import type { ReactNode } from "react";
import { Code } from "@/components/Code";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, GetApp, PageHero, Related } from "@/components/Page";
import { type Faq, faqToText } from "@/lib/content";
import { guideBySlug, guidePath } from "@/lib/guides";
import { articleLd, faqLd, howToLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const guide = guideBySlug("claude-desktop-user-data-dir");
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
    id: "step-folder",
    name: "Pick a folder for the second profile",
    text: "Choose an empty folder for the second profile, for example ~/claude-work. Claude creates it on first launch.",
    body: (
      <p>
        Choose a folder for the second profile, for example <code>~/claude-work</code>. It can be empty or not exist
        yet; Claude fills it on first launch. Never point two running copies at the same folder.
      </p>
    ),
  },
  {
    id: "step-launch",
    name: "Start a second Claude with open -n",
    text: "Run open -n -a Claude --args --user-data-dir=\"$HOME/claude-work\" in Terminal.",
    body: (
      <>
        <p>
          <code>-n</code> asks macOS for a new copy even though Claude is already running, and everything after{" "}
          <code>--args</code> goes to Claude itself:
        </p>
        <Code code={`open -n -a Claude --args --user-data-dir="$HOME/claude-work"`} />
      </>
    ),
  },
  {
    id: "step-sign-in",
    name: "Sign in with the other account",
    text: "Sign in with the second account. If you use Google or email sign-in, quit the main Claude first, because the claude:// link goes to whichever Claude macOS picks.",
    body: (
      <p>
        Sign in with the second account. Google and email sign-in finish with a <code>claude://</code> link, and macOS
        may hand it to your main Claude, so quit the main Claude while you sign in, then reopen it.
      </p>
    ),
  },
  {
    id: "step-launcher",
    name: "Wrap it in a launcher (optional)",
    text: "Make a small app with osacompile that runs the same command, so you can start the profile from Spotlight or the Dock.",
    body: (
      <>
        <p>So you don't have to type it every time, wrap the command in a small app:</p>
        <Code
          code={`osacompile -o ~/Applications/"Claude Work.app" \\
  -e 'do shell script "open -n -a Claude --args --user-data-dir=\\"$HOME/claude-work\\""'`}
        />
        <p>
          The launcher appears in Spotlight and can sit in the Dock, but once the window is open the Dock shows the
          normal Claude icon for it.
        </p>
      </>
    ),
  },
];

const faq: Faq[] = [
  {
    q: "Does Claude Desktop officially support --user-data-dir?",
    a: [
      "Anthropic doesn't document it as of December 2026. It is a standard Chromium and Electron switch that Claude Desktop honours today, and every multi-account tool for Claude Desktop relies on it, but a future version could change that.",
    ],
  },
  {
    q: "Why does my second Claude show the same icon in the Dock?",
    a: [
      "Because it is the same app: both copies run /Applications/Claude.app, so macOS gives them the same icon and name. A launcher app's icon only shows until the window opens. Multi Claude runs each instance from its own clone and gives it its own coloured, numbered icon.",
    ],
  },
  {
    q: "Why did my Claude sign-in open in the wrong window?",
    a: [
      "Browser sign-in returns through a claude:// link, and macOS delivers it to a Claude it chooses, usually not the one you are signing in to. Quit the other Claude windows while you sign in, or use Multi Claude's Sign In…, which hands the link to the instance that asked.",
    ],
  },
  {
    q: "Does --user-data-dir work for the claude command-line tool?",
    a: [
      "No, it is a Claude Desktop (Electron) switch. Tools that keep Claude Code's terminal settings apart per account use the CLAUDE_CONFIG_DIR environment variable instead.",
    ],
  },
  {
    q: "Where does Multi Claude keep each instance's data folder?",
    a: [
      "In ~/Library/Application Support/MultiClaude/Instances/<id>, or <id>-3p for an instance that runs on an API key. Your main Claude keeps using ~/Library/Application Support/Claude.",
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
          name: "Run a second Claude Desktop profile with --user-data-dir",
          description:
            "Start a second, separately signed-in Claude Desktop on a Mac with open -n and --user-data-dir, and wrap it in a launcher.",
          totalTime: "PT5M",
          supply: ["Claude Desktop in /Applications", "A second Claude account"],
          tool: ["Terminal"],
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
        lede="One flag gives Claude Desktop a second, separate profile. Here's what it does, how to use it, and the three things it doesn't fix."
        meta={
          <>
            <span>Updated 8 December 2026</span>
            <span>6 minutes</span>
          </>
        }
      />
      <div className="wrap guide">
        <article className="prose">
          <div className="tldr">
            <p>
              <strong>Short answer</strong>
              <code>open -n -a Claude --args --user-data-dir=&quot;$HOME/claude-work&quot;</code> starts a second Claude
              Desktop with its own sign-in and settings. It works, but both copies share one Dock icon, the regular Claude
              icon may bring the wrong one forward, and sign-in links go to the wrong window. <a href="/">Multi Claude</a>{" "}
              fixes all three.
            </p>
          </div>

          <h2 id="what">What --user-data-dir does</h2>
          <p>
            Claude Desktop is built on Electron, which is built on Chromium. Chromium keeps everything that belongs to
            a user, such as cookies, local storage, settings and caches, in one <em>user data directory</em>, and the{" "}
            <code>--user-data-dir</code> switch tells it to use a different one. For Claude that folder is normally{" "}
            <code>~/Library/Application Support/Claude</code>, and it holds the sign-in. Point a second copy at another
            folder and it has its own sign-in, chats list, settings and MCP servers, fully apart from the first.
          </p>
          <p>
            Anthropic doesn't document the switch, so treat it as something that works today rather than a promise. It
            is what every tool for this uses, Multi Claude included.
          </p>

          <h2 id="steps">Use it by hand</h2>
          <ol className="howto">
            {steps.map((s) => (
              <li key={s.id} id={s.id}>
                <h3>{s.name}</h3>
                {s.body}
              </li>
            ))}
          </ol>

          <h2 id="falls-short">Where open -n falls short</h2>
          <p>The second profile works. The trouble is everything around it, because macOS sees two copies of one app:</p>
          <h3 id="dock-icons">1. Two identical Dock icons</h3>
          <p>
            Both processes run <code>/Applications/Claude.app</code>, so the Dock shows two Claude icons with the same
            name. Cmd-Tab, the Dock and Mission Control give you no hint which is your work account. A launcher's custom
            icon disappears as soon as the window opens.
          </p>
          <h3 id="regular-icon">2. The regular Claude icon may open the wrong Claude</h3>
          <p>
            macOS tells running apps apart by the bundle they run from. With two copies of the same bundle running,
            clicking Claude in the Dock, Spotlight or Launchpad can bring the second profile forward instead of opening
            your main one.
          </p>
          <h3 id="sign-in-links">3. Sign-in links land in the wrong window</h3>
          <p>
            Google and email sign-in finish in the browser, which opens a <code>claude://</code> link. That URL scheme
            belongs to Claude's bundle, and macOS delivers it to a Claude it chooses, often your main one, so the new
            profile never completes its sign-in. The usual advice is to quit every other Claude while you sign in.
          </p>
          <p>
            Smaller things add up too: forget the flag once (a Spotlight search, a Login Item, Claude restarting itself)
            and you are back in your main profile, and nothing backs the extra folders up.
          </p>

          <h2 id="multi-claude">How Multi Claude solves it</h2>
          <p>
            Multi Claude uses the same switch, and adds the parts that make it feel like separate apps:
          </p>
          <ul>
            <li>
              <strong>Its own app per instance.</strong> Each instance is a small app in <code>~/Applications</code>{" "}
              with its own name, bundle id and coloured, numbered icon. Spotlight, Raycast, Alfred and the Dock treat it
              like any app.
            </li>
            <li>
              <strong>Its own path.</strong> Opening it starts Claude from a fresh APFS clone of Claude.app in{" "}
              <code>…/MultiClaude/Runtime.noindex/&lt;id&gt;</code>, which takes about 0.2 seconds and no extra disk
              space. macOS sees a different app, so the regular Claude icon keeps opening your main Claude. The clone is
              never patched or re-signed, and it is removed when the instance quits.
            </li>
            <li>
              <strong>Its own data folder.</strong> The clone runs with{" "}
              <code>--user-data-dir=…/MultiClaude/Instances/&lt;id&gt;</code>, every time, however you open it.
            </li>
            <li>
              <strong>Sign-in relay.</strong> During Sign In…, Multi Claude briefly takes the <code>claude://</code>{" "}
              link type, sends the link to the instance that asked as a standard “open URL” Apple Event, then gives the
              link type back to Claude. Nothing needs to quit.
            </li>
            <li>
              <strong>No duplicates.</strong> Opening an instance that is already running brings its window forward; it
              is found by its data folder.
            </li>
          </ul>
          <p>
            On top of that come <a href={guidePath("claude-desktop-api-key-gateway")}>API key instances</a>,{" "}
            <a href={guidePath("back-up-claude-desktop")}>automatic backups</a>, safe updates and a{" "}
            <a href="/docs#command-line">command line</a>.
          </p>

          <div className="table-wrap">
            <table>
              <caption>open -n with --user-data-dir compared with Multi Claude</caption>
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  <th scope="col">open -n one-liner</th>
                  <th scope="col">Multi Claude</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Separate sign-in, chats and settings</th>
                  <td>Yes</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">Own Dock icon per account</th>
                  <td>No, every copy looks the same</td>
                  <td>Colour, number, label and API tag</td>
                </tr>
                <tr>
                  <th scope="row">Regular Claude icon opens your main Claude</th>
                  <td>Not reliably</td>
                  <td>Yes, instances run from their own clone</td>
                </tr>
                <tr>
                  <th scope="row">Google or email sign-in with others open</th>
                  <td>Quit the others first</td>
                  <td>Link routed to the right instance</td>
                </tr>
                <tr>
                  <th scope="row">Setup</th>
                  <td>One Terminal command, nothing to install</td>
                  <td>An app to install</td>
                </tr>
              </tbody>
            </table>
          </div>

          <GetApp />

          <h2 id="faq">FAQ</h2>
          <FaqList items={faq} />

          <Related current={guide.slug} />
        </article>
      </div>
    </>
  );
}
