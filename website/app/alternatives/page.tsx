import { Code } from "@/components/Code";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, PageHero, Related } from "@/components/Page";
import { type Faq, faqToText } from "@/lib/content";
import { guidePath } from "@/lib/guides";
import { articleLd, faqLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const title = "Multi Claude vs Parall, claude-desktop-profiles and other ways to run multiple Claude accounts";
const description =
  "Parall, claude-desktop-profiles, claude-multi-desktop, claude-fix and more, compared: the ways to run several Claude Desktop accounts on one Mac, side by side.";
const path = "/alternatives";
const asOf = "8 December 2026";

export const metadata = pageMeta({
  path,
  title,
  absoluteTitle: true,
  description,
  article: { published: "2026-12-08", modified: site.updated },
});

/** y = yes, p = partly or with a catch, n = no, u = not stated in the project's README or site. */
type Mark = "y" | "p" | "n" | "u";
type Cell = [Mark, string];

type Row = {
  name: string;
  href: string;
  by: string;
  kind: string;
  simultaneous: Cell;
  dock: Cell;
  regularIcon: Cell;
  signIn: Cell;
  api: Cell;
  backups: Cell;
  updates: string;
  price: string;
  notes: string;
  us?: boolean;
};

const rows: Row[] = [
  {
    name: "Multi Claude",
    href: "/",
    by: "this site",
    kind: "macOS app + CLI",
    us: true,
    simultaneous: ["y", "Yes"],
    dock: ["y", "Colour, number, label strip and API tag"],
    regularIcon: ["y", "Yes, each instance runs from its own clone"],
    signIn: ["y", "Yes, the claude:// link is relayed to the instance that asked"],
    api: ["y", "Anthropic API or any Anthropic-compatible gateway, per instance"],
    backups: ["y", "On quit and nightly, open ones too; encrypted upload to S3, R2, B2, Wasabi, MinIO"],
    updates: "Instances start from the installed Claude; opt-in safe updates with signature check and roll back",
    price: "Free, MIT",
    notes: "macOS 14+. Not notarized. More moving parts than a script.",
  },
  {
    name: "Parall",
    href: "https://parall.app/",
    by: "commercial",
    kind: "Mac App Store app, any app",
    simultaneous: ["y", "Yes"],
    dock: ["y", "Own name and icon per shortcut"],
    regularIcon: ["u", "—"],
    signIn: ["n", "Close other instances while a browser sign-in completes"],
    api: ["u", "— (generic arguments and environment variables per shortcut)"],
    backups: ["u", "—"],
    updates: "Shortcuts launch the original app, so its updates apply after a shortcut restarts",
    price: "$10.99 one-time (US Mac App Store), closed source",
    notes: "Works with many apps, not only Claude. macOS 10.11+. Never modifies the target app.",
  },
  {
    name: "claude-multi-desktop",
    href: "https://github.com/jackson-cmd/claude-multi-desktop",
    by: "jackson-cmd · 608★",
    kind: "Bash script (Homebrew, npm, PyPI)",
    simultaneous: ["y", "Yes"],
    dock: ["p", "Launcher icon; an open window shows the normal Claude icon"],
    regularIcon: ["n", "No, it brings an open window forward; a “Main” launcher opens your first account"],
    signIn: ["n", "No routing; quit the other windows if the sign-in lands in the wrong one"],
    api: ["u", "—"],
    backups: ["u", "—"],
    updates: "One Claude.app, so one update covers every account; quit all accounts first",
    price: "Free, MIT",
    notes: "No copy of Claude.app, nothing re-signed. Shares one Claude Code setup; sessions can message each other.",
  },
  {
    name: "claude-multiprofile",
    href: "https://github.com/jmdarre-v/claude-multiprofile",
    by: "jmdarre-v · 244★",
    kind: "npm CLI (Node 18+)",
    simultaneous: ["y", "Yes"],
    dock: ["p", "Optional tinted copy of Claude.app (off by default)"],
    regularIcon: ["u", "—"],
    signIn: ["p", "Email-code sign-in with your main Claude open; Google sign-in needs the others quit"],
    api: ["u", "—"],
    backups: ["u", "—"],
    updates: "Blocks each copy's own updater and re-clones it when it falls behind /Applications",
    price: "Free, MIT",
    notes: "Also separates Claude Code profiles, and can give each profile its own gh login.",
  },
  {
    name: "Claude Profiles (claude-desktop-profiles)",
    href: "https://github.com/odahcam/claude-desktop-profiles",
    by: "odahcam · 61★",
    kind: "SwiftUI app + cdp CLI",
    simultaneous: ["y", "Yes"],
    dock: ["y", "8 colours; the running profile's Dock tile wears its colour"],
    regularIcon: ["u", "—"],
    signIn: ["n", "Quit every other Claude window for a profile's first sign-in"],
    api: ["u", "—"],
    backups: ["u", "—"],
    updates: "Each profile installs Claude's updates itself; a watchdog keeps it on its profile",
    price: "Free, MIT",
    notes: "macOS 13+. About 1,700 lines of shell and Swift. APFS clones of Claude.app.",
  },
  {
    name: "claude-fix",
    href: "https://github.com/sarhej/claude-fix",
    by: "sarhej · 26★",
    kind: "Shell script (Homebrew or curl)",
    simultaneous: ["y", "Yes"],
    dock: ["p", "Lettered launcher icons; a running window may show Claude's icon"],
    regularIcon: ["u", "—"],
    signIn: ["y", "Optional link router asks which profile to continue in"],
    api: ["u", "—"],
    backups: ["u", "—"],
    updates: "Nothing is copied, so Claude's own updates apply to every profile",
    price: "Free, MIT",
    notes: "One dependency-free script; never modifies Claude.app.",
  },
  {
    name: "ClaudeMultiAccount",
    href: "https://github.com/ApolloAutomation/ClaudeMultiAccount",
    by: "ApolloAutomation · 0★ (new)",
    kind: "SwiftUI app + menu bar panel",
    simultaneous: ["y", "Yes"],
    dock: ["y", "Claude's icon with a coloured letter badge, optional window border"],
    regularIcon: ["u", "—"],
    signIn: ["y", "Optional claude:// routing; asks when several are open"],
    api: ["u", "—"],
    backups: ["p", "Export and restore a profile as a .zip"],
    updates: "Claude is never patched, so its own updates apply; reopens on the right profile after an update",
    price: "Free, MIT",
    notes: "macOS 26+. Shows plan usage per profile; global hotkeys.",
  },
  {
    name: "two-claude-accounts-mac",
    href: "https://github.com/MelkonTech/two-claude-accounts-mac",
    by: "MelkonTech · 12★",
    kind: "Bash script + written guide",
    simultaneous: ["y", "Yes"],
    dock: ["y", "Own name and Dock icon (custom .icns)"],
    regularIcon: ["y", "Yes, the copy gets its own bundle id"],
    signIn: ["n", "Quit the other Claude while signing in"],
    api: ["u", "—"],
    backups: ["u", "—"],
    updates: "The copy doesn't auto-update; re-run the script with --update",
    price: "Free, MIT",
    notes: "macOS 12+. Copies Claude.app and re-signs it ad hoc. Built for two accounts.",
  },
  {
    name: "DoppelDock",
    href: "https://github.com/ZarinLab/doppeldock",
    by: "ZarinLab · 2★",
    kind: "macOS app + CLI, any Electron app",
    simultaneous: ["y", "Yes"],
    dock: ["y", "Coloured icon in its copy mode; letter badge"],
    regularIcon: ["y", "In copy mode (new bundle id; links keep opening the original)"],
    signIn: ["n", "“Sign in with Google” may send you back to the original app"],
    api: ["u", "—"],
    backups: ["u", "—"],
    updates: "The copy updates itself from the original app when you open it",
    price: "Free, MIT",
    notes: "macOS 12+. Also Slack, Discord, VS Code and other Electron apps.",
  },
  {
    name: "claude-desktop-multi-instance",
    href: "https://github.com/weidwonder/claude-desktop-multi-instance",
    by: "weidwonder · 13★",
    kind: "Bash script",
    simultaneous: ["p", "Unclear: the README says yes in its tagline and no in its FAQ"],
    dock: ["p", "Custom name in the Dock"],
    regularIcon: ["u", "—"],
    signIn: ["u", "—"],
    api: ["u", "—"],
    backups: ["p", "Backs up the original configuration"],
    updates: "—",
    price: "Free, MIT",
    notes: "Not updated since June 2025. Focus on separate MCP configurations.",
  },
  {
    name: "open -n one-liner",
    href: guidePath("claude-desktop-user-data-dir"),
    by: "built into macOS",
    kind: "Terminal command",
    simultaneous: ["y", "Yes"],
    dock: ["n", "No, every copy shows the same icon"],
    regularIcon: ["n", "Not reliably"],
    signIn: ["n", "Quit the others while signing in"],
    api: ["p", "By hand, in Claude's own third-party inference settings"],
    backups: ["n", "No"],
    updates: "Every copy runs the installed Claude",
    price: "Free",
    notes: "Nothing to install. See the --user-data-dir guide.",
  },
];

const symbols: Record<Mark, string> = { y: "✓", p: "◐", n: "✕", u: "" };
const words: Record<Mark, string> = { y: "Yes: ", p: "Partly: ", n: "No: ", u: "" };

function C({ cell }: { cell: Cell }) {
  const [m, text] = cell;
  return (
    <td>
      {m !== "u" ? (
        <span className={`mark mark-${m === "y" ? "yes" : m === "p" ? "part" : "no"}`} aria-hidden="true">
          {symbols[m]}
        </span>
      ) : null}
      {m !== "u" ? <span className="sr-only">{words[m]}</span> : null}
      {text}
    </td>
  );
}

const faq: Faq[] = [
  {
    q: "What is the best way to run two Claude accounts on a Mac?",
    a: [
      "It depends on what you need. For two accounts and nothing else, a small script such as claude-fix or claude-multi-desktop, or a one-line open -n command, is enough. If you want each account to have its own Dock icon, sign in without quitting the others, run an API key next to your subscription and keep backups, Multi Claude does all of that. Parall is the paid option that works with many apps, not just Claude.",
    ],
  },
  {
    q: "Is there a free alternative to Parall for Claude Desktop?",
    a: [
      "Yes. Multi Claude, Claude Profiles (claude-desktop-profiles), claude-multi-desktop, claude-multiprofile, claude-fix, ClaudeMultiAccount, two-claude-accounts-mac and DoppelDock are all free and MIT-licensed. They differ in Dock icons, sign-in handling and updates; see the table.",
    ],
  },
  {
    q: "Do all these tools use --user-data-dir?",
    a: [
      "The ones that publish their method do: each starts Claude Desktop with its own data folder. They differ in whether they launch the installed Claude.app directly, an APFS clone of it, or a re-signed copy with its own bundle id, which decides how the Dock icon, the regular Claude icon and sign-in links behave.",
    ],
  },
  {
    q: "Does Claude Desktop support multiple accounts natively?",
    a: [
      "Not for accounts with different email addresses, as of December 2026. Claude Desktop can switch between an individual and a Team or Enterprise account that share an email; otherwise Anthropic's help centre says to log out and log in with the other address.",
    ],
  },
];

export default function Alternatives() {
  return (
    <>
      <JsonLd data={articleLd({ path, title, description, published: "2026-12-08", modified: site.updated })} />
      <JsonLd data={faqLd(faqToText(faq))} />
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Alternatives", path },
        ]}
        title="Multi Claude vs Parall, claude-desktop-profiles and other ways to run multiple Claude accounts"
        lede="There are several good ways to use more than one Claude account on a Mac. Here is what each one does, side by side, including where the others are simpler."
        meta={
          <>
            <span>As of {asOf}</span>
            <span>Facts from each project's README or website</span>
          </>
        }
      />
      <div className="wrap alt-wrap">
        <div className="prose">
          <p>
            Every tool below solves the same problem: Claude Desktop keeps one account per data folder, so a second
            account needs a second Claude with its own folder. They differ in how they start that second Claude, which
            decides what you see in the Dock, whether the regular Claude icon still opens your main Claude, and whether
            you have to quit the others to sign in. The <a href={guidePath("claude-desktop-user-data-dir")}>--user-data-dir
            guide</a> explains the mechanics.
          </p>
          <p className="muted small">
            How to read the table: ✓ yes, ◐ partly or with a catch, ✕ no, — not stated in the project's README or
            website (it may still work). Stars and dates are from GitHub on {asOf}. Spotted a mistake?{" "}
            <a href={site.issues}>Open an issue</a> and it will be fixed.
          </p>
        </div>

        <div className="table-wrap">
          <table className="alt-table">
            <caption>Ways to run multiple Claude Desktop accounts on a Mac, as of {asOf}</caption>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Run at the same time</th>
                <th scope="col">Own Dock icon per account</th>
                <th scope="col">Regular Claude icon opens main Claude</th>
                <th scope="col">Sign in without quitting others</th>
                <th scope="col">API key / gateway instances</th>
                <th scope="col">Backups / S3</th>
                <th scope="col">Claude updates</th>
                <th scope="col">Open source / price</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className={r.us ? "us" : undefined}>
                  <th scope="row">
                    <a href={r.href}>{r.name}</a>
                    <small>{r.by}</small>
                    <small>{r.kind}</small>
                  </th>
                  <C cell={r.simultaneous} />
                  <C cell={r.dock} />
                  <C cell={r.regularIcon} />
                  <C cell={r.signIn} />
                  <C cell={r.api} />
                  <C cell={r.backups} />
                  <td>{r.updates}</td>
                  <td>{r.price}</td>
                  <td>{r.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose">
          <h2 id="simpler">When another tool is the better fit</h2>
          <ul>
            <li>
              <strong>You want the smallest possible thing.</strong> <a href="https://github.com/sarhej/claude-fix">claude-fix</a>{" "}
              and <a href="https://github.com/jackson-cmd/claude-multi-desktop">claude-multi-desktop</a> are single
              scripts you can read in minutes, and they never copy Claude.app, so Claude's own updates simply apply. The{" "}
              <code>open -n</code> one-liner needs nothing at all.
            </li>
            <li>
              <strong>You want more than Claude.</strong> <a href="https://parall.app/">Parall</a> and{" "}
              <a href="https://github.com/ZarinLab/doppeldock">DoppelDock</a> make second copies of other apps too, such
              as Slack or VS Code. Parall comes from the Mac App Store, so there is no Gatekeeper workaround.
            </li>
            <li>
              <strong>You live in Claude Code in the terminal.</strong>{" "}
              <a href="https://github.com/jmdarre-v/claude-multiprofile">claude-multiprofile</a> also separates Claude
              Code profiles and GitHub logins, and claude-multi-desktop shares one Claude Code setup across accounts on
              purpose.
            </li>
            <li>
              <strong>You want plan usage in the menu bar.</strong>{" "}
              <a href="https://github.com/ApolloAutomation/ClaudeMultiAccount">ClaudeMultiAccount</a> shows each
              profile's usage, on macOS 26 or later.
            </li>
            <li>
              <strong>Your Mac runs macOS 13 or older.</strong> Multi Claude needs macOS 14.{" "}
              <a href="https://github.com/odahcam/claude-desktop-profiles">Claude Profiles</a> supports macOS 13,
              two-claude-accounts-mac and DoppelDock macOS 12, and Parall goes back to 10.11.
            </li>
          </ul>

          <h2 id="why-multi-claude">Where Multi Claude goes further</h2>
          <p>
            Multi Claude is built for people who keep several accounts open all day. It is the only tool here that
            combines all of these, based on what each project documents:
          </p>
          <ul>
            <li>its own coloured, numbered Dock icon per instance, while the regular Claude icon keeps opening your main Claude;</li>
            <li>Google and email sign-in without quitting anything, because the sign-in link is handed to the right instance;</li>
            <li>
              instances that run on an <a href={guidePath("claude-desktop-api-key-gateway")}>Anthropic API key or a gateway</a>,
              next to your subscription;
            </li>
            <li>
              <a href={guidePath("back-up-claude-desktop")}>backups</a> on quit and every night, with encrypted copies in
              your own S3-compatible bucket;
            </li>
            <li>opt-in safe updates with a signature check and roll back, a Health view and a full command line.</li>
          </ul>
          <Code code={`# Try it: download, then create a second instance from the app or the command line
"${site.binary}" --create-instance "Claude Work" Blue 2 WORK`} />
          <p>
            <a href={site.download}>Download Multi Claude</a> (free, MIT) or read the{" "}
            <a href={guidePath("run-multiple-claude-accounts-on-mac")}>step-by-step guide</a>.
          </p>

          <h2 id="projects">The projects in a sentence each</h2>
          <ul className="alt-notes">
            {rows
              .filter((r) => !r.us)
              .map((r) => (
                <li key={r.name}>
                  <h3>
                    <a href={r.href}>{r.name}</a>
                  </h3>
                  <p>
                    {r.kind}. {r.notes}
                  </p>
                  <p className="muted">
                    {r.by} · {r.price}
                  </p>
                </li>
              ))}
          </ul>

          <h3 id="also">Also out there</h3>
          <p>
            Projects we found but haven't compared in detail:{" "}
            <a href="https://github.com/bnimit/duplex">Duplex</a> (wrapper apps for any Electron app),{" "}
            <a href="https://github.com/dakiquang/claude-desktop-twins">claude-desktop-twins</a> (each account as its
            own app),{" "}
            <a href="https://github.com/slukedev/claude-profile-hub">claude-profile-hub</a> and{" "}
            <a href="https://github.com/calebbarzee/claude-profiles">claude-profiles</a> (profiles that move Claude Code
            session history between them).
          </p>

          <h2 id="faq">FAQ</h2>
          <FaqList items={faq} />

          <Related current="alternatives" />
        </div>
      </div>
    </>
  );
}
