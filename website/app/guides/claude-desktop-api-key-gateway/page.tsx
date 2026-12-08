import type { ReactNode } from "react";
import { Code } from "@/components/Code";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, GetApp, PageHero, Related } from "@/components/Page";
import { type Faq, faqToText } from "@/lib/content";
import { guideBySlug, guidePath } from "@/lib/guides";
import { articleLd, faqLd, howToLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const guide = guideBySlug("claude-desktop-api-key-gateway");
const path = guidePath(guide.slug);
const published = "2026-12-08";

const docs3p = "https://claude.com/docs/third-party/claude-desktop/overview";
const docsGateway = "https://claude.com/docs/third-party/claude-desktop/gateway";
const docsInstall = "https://claude.com/docs/third-party/claude-desktop/installation";

export const metadata = pageMeta({
  path,
  title: guide.title,
  description: guide.description,
  article: { published, modified: guide.updated },
});

type Step = { id: string; name: string; text: string; body: ReactNode };

const steps: Step[] = [
  {
    id: "step-key",
    name: "Get a key and, for a gateway, its address",
    text: "Create an API key in the Anthropic Console, or get the gateway's base URL, key and expected header from whoever runs it.",
    body: (
      <p>
        For Anthropic's API, create a key in the <a href="https://console.anthropic.com/">Anthropic Console</a>. For a
        gateway, ask whoever runs it for three things: the base URL, a key, and whether the key goes in an{" "}
        <code>x-api-key</code> header or in <code>Authorization: Bearer</code>. Ask for the model ids too if the
        gateway uses its own names.
      </p>
    ),
  },
  {
    id: "step-instance",
    name: "Create an API instance",
    text: "In Multi Claude, click New Instance (or edit an existing one) and set Connect with to API key.",
    body: (
      <p>
        In Multi Claude, click <strong>New Instance</strong>, or edit an existing instance, and set{" "}
        <strong>Connect with</strong> to <strong>API key</strong>. Pick a name such as <em>Claude API</em> and a
        colour; its Dock icon gets an <strong>API</strong> tag so you never confuse it with a subscription.
      </p>
    ),
  },
  {
    id: "step-endpoint",
    name: "Enter the base URL",
    text: "Leave Base URL blank for Anthropic's API, or enter the gateway's address, the one Claude adds /v1/messages to.",
    body: (
      <p>
        Leave <strong>Base URL</strong> blank to use Anthropic's API directly. For a gateway, enter the address that
        Claude adds <code>/v1/messages</code> to, for example <code>https://gateway.example.com/anthropic</code>.
      </p>
    ),
  },
  {
    id: "step-auth",
    name: "Add the key, the header and optional models",
    text: "Paste the key, choose x-api-key or Authorization: Bearer, and optionally list model ids and extra headers.",
    body: (
      <p>
        Paste the key and choose how it is sent: <code>x-api-key</code> or <code>Authorization: Bearer</code>.
        Optionally list the <strong>model ids</strong> that should appear in Claude's model menu, and any{" "}
        <strong>extra headers</strong> the gateway wants, such as a team or project id.
      </p>
    ),
  },
  {
    id: "step-test",
    name: "Test the connection",
    text: "Click Test Connection. It asks the API for its model list, so it costs no tokens.",
    body: (
      <p>
        Click <strong>Test Connection</strong>. It asks the endpoint for its model list, so it costs no tokens, and
        tells you if the URL, key or header is wrong before Claude ever starts.
      </p>
    ),
  },
  {
    id: "step-open",
    name: "Open the instance",
    text: "Open the instance from its Dock icon. On first start Claude seals the key with a key held in the macOS keychain.",
    body: (
      <p>
        Open the instance. There is no sign-in: it goes straight to Claude, running on your key. On first start,
        Claude seals the key with a key held in the macOS keychain, the same as when you set it up in Claude's own
        window.
      </p>
    ),
  },
];

const faq: Faq[] = [
  {
    q: "Can Claude Desktop use an API key instead of a Claude subscription?",
    a: [
      "Yes. Anthropic documents this as Claude Desktop on third-party inference: the app sends all model requests to a provider you configure, which can be the Anthropic API, a compatible gateway, Amazon Bedrock, Google Cloud or Microsoft Foundry, and you don't sign in with an Anthropic account.",
    ],
  },
  {
    q: "Can I use my Claude subscription and an API key at the same time?",
    a: [
      "Not in a single Claude Desktop, which runs either on an account or on third-party inference. With Multi Claude you can: keep your subscription in the regular Claude and run the key in a separate API instance, both open at once.",
    ],
  },
  {
    q: "Does Test Connection cost tokens?",
    a: ["No. It only asks the endpoint for its list of models."],
  },
  {
    q: "Can I point an instance at Amazon Bedrock or Google Cloud directly?",
    a: [
      "Multi Claude's form covers the Anthropic API and Anthropic-compatible gateways, and a gateway can route to Bedrock or another cloud behind the scenes. Direct Bedrock, Google Cloud and Foundry setups are configured through Claude's own third-party inference settings, described in Anthropic's documentation.",
    ],
  },
  {
    q: "Where is the API key stored?",
    a: [
      "In the instance's own data folder (its name ends in -3p), written the way Claude's setup window writes it. When the instance first starts, Claude seals the key with a key from the macOS keychain, so it only works on that Mac. Copying profiles to another Mac never copies API settings.",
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
          name: guide.title,
          description: guide.description,
          totalTime: "PT5M",
          supply: ["An Anthropic API key, or a gateway URL and key", "Claude Desktop in /Applications"],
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
        lede="Claude Desktop can run on an Anthropic API key or your company's LLM gateway instead of a Claude login. Here is how that works, and how to have it next to your normal account."
        meta={
          <>
            <span>Updated 8 December 2026</span>
            <span>5 minutes</span>
          </>
        }
      />
      <div className="wrap guide">
        <article className="prose">
          <div className="tldr">
            <p>
              <strong>Short answer</strong>
              Claude Desktop has a third-party inference mode that sends requests to an API key or gateway instead of a
              Claude account. It applies to the whole app, so to keep your subscription too, run the key in a second
              instance. In <a href="/">Multi Claude</a> that's <em>New Instance → Connect with: API key</em>.
            </p>
          </div>

          <h2 id="what">What “third-party inference” is</h2>
          <p>
            Anthropic documents a mode called <a href={docs3p}>Claude Desktop on third-party (3P)</a>. In it, Claude
            Desktop routes all model requests to a provider you configure: Amazon Bedrock, Google Cloud, Microsoft
            Foundry, <a href={docsGateway}>any compatible gateway you operate</a>, or the Anthropic API directly. You
            don't sign in with an Anthropic account, and conversations are stored on the Mac rather than in a claude.ai
            account. On macOS the app keeps this mode's data in <code>~/Library/Application Support/Claude-3p</code>.
          </p>
          <p>
            On a single Mac you turn it on through Claude's own menus (Help → Troubleshooting → Enable Developer Mode,
            then Developer → Configure Third-Party Inference…, as the <a href={docsInstall}>setup guide</a> describes).
            That's fine if the Mac should only ever use the key. It's awkward if you also have a Pro, Max or Team
            subscription: the app is either on your account or on the key.
          </p>

          <h2 id="why-instance">Why a separate instance helps</h2>
          <p>
            Put the key in its own Claude Desktop instance and both run at the same time: the regular Claude on your
            subscription, and a second Dock icon, tagged API, on the key or gateway. Typical reasons:
          </p>
          <ul>
            <li>Your company routes model traffic through a gateway for logging, spend limits or data rules.</li>
            <li>You want pay-as-you-go usage for heavy jobs without touching your subscription's limits.</li>
            <li>You test models or settings that a gateway exposes under its own ids.</li>
          </ul>

          <h2 id="steps">Set up an API instance</h2>
          <ol className="howto">
            {steps.map((s) => (
              <li key={s.id} id={s.id}>
                <h3>{s.name}</h3>
                {s.body}
              </li>
            ))}
          </ol>

          <GetApp />

          <h2 id="cli">From the command line</h2>
          <p>The same settings can be written from a script, which is handy for a team rolling out one gateway:</p>
          <Code
            label="api.json"
            lang="json"
            code={`{
  "baseURL": "https://gateway.example.com/anthropic",
  "apiKey": "…",
  "authScheme": "bearer",
  "models": ["model-id-1", "model-id-2"],
  "headers": { "x-team": "research" }
}`}
          />
          <Code
            code={`S="${site.binary}"
"$S" --configure-api "Claude API" < api.json   # authScheme: x-api-key or bearer
"$S" --api-status "Claude API"                 # endpoint, key state, models, header names
"$S" --api-test "Claude API"
"$S" --configure-api "Claude API" account      # back to a Claude account`}
          />
          <p>Delete the file afterwards; it holds the key in plain text.</p>

          <h2 id="good-to-know">Good to know</h2>
          <ul>
            <li>
              <strong>Switching is reversible.</strong> An instance can go from account to API key and back. Each setup
              has its own folder (API instances use <code>Instances/&lt;id&gt;-3p</code>), so switching back finds the old
              sign-in or API history again.
            </li>
            <li>
              <strong>Sealed keys stay on this Mac.</strong> Once Claude has sealed a key, a backup restored on another
              Mac needs the key entered again, and <em>Copy to another Mac</em> never sends API settings. A sealed key
              can't be tested from the command line; type it again in the app to test it.
            </li>
            <li>
              <strong>Your main Claude can be on a key too.</strong> If you set up third-party inference in the regular
              Claude, Multi Claude's Health view marks its row <em>API key</em> and backs up its <code>Claude-3p</code>{" "}
              folder.
            </li>
          </ul>

          <h2 id="faq">FAQ</h2>
          <FaqList items={faq} />

          <Related current={guide.slug} />
        </article>
      </div>
    </>
  );
}
