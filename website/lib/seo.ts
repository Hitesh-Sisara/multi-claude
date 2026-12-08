import type { Metadata } from "next";
import { site } from "./site";

const ogImage = {
  url: `${site.url}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Multi Claude: run multiple Claude Desktop accounts on one Mac, each with its own numbered Dock icon",
};

/** Search phrases the app answers. Used in the SoftwareApplication JSON-LD and the meta keywords. */
export const keywords = [
  "run multiple Claude Desktop accounts on Mac",
  "run two Claude accounts on Mac",
  "multiple Claude Desktop instances",
  "Claude Desktop multiple accounts",
  "Claude Desktop profiles",
  "switch Claude accounts",
  "claude desktop --user-data-dir",
  "Claude Desktop API key",
  "Claude Desktop gateway",
  "backup Claude Desktop",
  "Multi Claude",
  "Seatbay",
];

/** Per-page metadata: title, description, canonical URL, Open Graph and Twitter card. */
export function pageMeta(opts: {
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
  /** Guides are articles; everything else is a website page. */
  article?: { published: string; modified: string };
}): Metadata {
  const url = new URL(opts.path, site.url).toString();
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} · ${site.name}`;
  const ogBase = {
    url,
    siteName: site.name,
    title: fullTitle,
    description: opts.description,
    locale: "en_US",
    images: [ogImage],
  };
  const openGraph: NonNullable<Metadata["openGraph"]> = opts.article
    ? {
        ...ogBase,
        type: "article",
        publishedTime: opts.article.published,
        modifiedTime: opts.article.modified,
        authors: [site.author.url],
      }
    : { ...ogBase, type: "website" };
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}

export const authorLd = {
  "@type": "Person",
  "@id": `${site.url}/#author`,
  name: site.author.name,
  url: site.author.url,
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: ["MultiClaude", "multi-claude", site.formerName],
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#author` },
};

export const softwareLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/#software`,
  name: site.name,
  alternateName: ["MultiClaude", "multi-claude", site.formerName],
  description: site.description,
  url: site.url,
  image: `${site.url}/og-image.png`,
  screenshot: `${site.url}/og-image.png`,
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Productivity",
  operatingSystem: "macOS 14 or later",
  processorRequirements: "Apple silicon or Intel",
  softwareRequirements: "Claude Desktop installed in /Applications",
  softwareVersion: site.version,
  downloadUrl: site.download,
  installUrl: site.releases,
  releaseNotes: site.releases,
  license: "https://opensource.org/licenses/MIT",
  isAccessibleForFree: true,
  keywords: keywords.join(", "),
  featureList: [
    "Several Claude Desktop instances running at the same time, each with its own account and data folder",
    "Coloured, numbered Dock icon per instance, with an optional label and an API tag",
    "The regular Claude icon still opens your main Claude",
    "Sign an instance in without quitting the others (claude:// link relay)",
    "API key or Anthropic-compatible gateway per instance",
    "Backups on quit and nightly, with encrypted upload to S3, R2, B2, Wasabi or MinIO",
    "Safe updates with signature check and roll back",
    "Health view, sleep for idle instances, copy profiles to another Mac, full command line",
  ],
  codeRepository: site.repo,
  sameAs: [site.repo],
  author: authorLd,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: site.download,
  },
};

/** SoftwareSourceCode entry so the repository and licence are explicit for crawlers. */
export const sourceCodeLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  "@id": `${site.url}/#source`,
  name: `${site.name} source code`,
  alternateName: ["multi-claude", site.formerName],
  description: site.description,
  codeRepository: site.repo,
  url: site.repo,
  programmingLanguage: "Swift",
  runtimePlatform: "macOS",
  version: site.version,
  license: "https://opensource.org/licenses/MIT",
  keywords: keywords.join(", "),
  author: authorLd,
  targetProduct: { "@id": `${site.url}/#software` },
};

export function faqLd(items: { q: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.text },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: new URL(i.path, site.url).toString(),
    })),
  };
}

/** HowTo JSON-LD. Each step's id becomes an anchor on the page, so the steps link back to it. */
export function howToLd(opts: {
  path: string;
  name: string;
  description: string;
  totalTime?: string;
  supply?: string[];
  tool?: string[];
  steps: { id: string; name: string; text: string }[];
}) {
  const url = new URL(opts.path, site.url).toString();
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    ...(opts.totalTime ? { totalTime: opts.totalTime } : {}),
    ...(opts.supply ? { supply: opts.supply.map((name) => ({ "@type": "HowToSupply", name })) } : {}),
    ...(opts.tool ? { tool: opts.tool.map((name) => ({ "@type": "HowToTool", name })) } : {}),
    step: opts.steps.map((s, n) => ({
      "@type": "HowToStep",
      position: n + 1,
      name: s.name,
      text: s.text,
      url: `${url}#${s.id}`,
    })),
  };
}

/** TechArticle JSON-LD for a guide or the comparison page. */
export function articleLd(opts: { path: string; title: string; description: string; published: string; modified: string }) {
  const url = new URL(opts.path, site.url).toString();
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: opts.title,
    description: opts.description,
    url,
    mainEntityOfPage: url,
    image: `${site.url}/og-image.png`,
    datePublished: opts.published,
    dateModified: opts.modified,
    inLanguage: "en",
    author: authorLd,
    publisher: authorLd,
    about: { "@id": `${site.url}/#software` },
    isPartOf: { "@id": `${site.url}/#website` },
  };
}
