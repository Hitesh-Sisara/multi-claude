import { JsonLd } from "@/components/JsonLd";
import { IconArrow } from "@/components/Icons";
import { PageHero } from "@/components/Page";
import { guidePath, guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const description =
  "Claude Desktop how-tos for macOS: run multiple accounts at once, use an API key or gateway, back up and restore, and how --user-data-dir works.";

export const metadata = pageMeta({
  path: "/guides",
  title: "Claude Desktop guides for Mac: multiple accounts, API keys, backups",
  description,
});

const listLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Claude Desktop guides",
  description,
  url: `${site.url}/guides`,
  isPartOf: { "@id": `${site.url}/#website` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [...guides.map((g) => ({ name: g.title, path: guidePath(g.slug) })), {
      name: "Multi Claude vs Parall, claude-desktop-profiles and other ways to run multiple Claude accounts",
      path: "/alternatives",
    }].map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.name,
      url: `${site.url}${g.path}`,
    })),
  },
};

export default function GuidesIndex() {
  return (
    <>
      <JsonLd data={listLd} />
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
        title="Claude Desktop guides"
        lede="Practical how-tos for running Claude Desktop on a Mac: more than one account, API keys and gateways, backups, and what happens under the hood."
      />
      <section>
        <div className="wrap guide">
          <ul className="guide-cards">
            {guides.map((g) => (
              <li key={g.slug}>
                <a className="card guide-card" href={guidePath(g.slug)}>
                  <h2>{g.title}</h2>
                  <p>{g.description}</p>
                  <span className="text-link">
                    Read the guide <IconArrow className="inline-arrow" />
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a className="card guide-card" href="/alternatives">
                <h2>Multi Claude vs Parall, claude-desktop-profiles and other tools</h2>
                <p>
                  Every way we know of to run more than one Claude account on a Mac, compared feature by feature, with
                  links to each project and where each one is simpler.
                </p>
                <span className="text-link">
                  See the comparison <IconArrow className="inline-arrow" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
