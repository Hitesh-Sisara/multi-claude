// Building blocks for the inner pages: the hero with breadcrumbs (and its BreadcrumbList JSON-LD),
// the FAQ list, the list of related guides and the download box.

import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { IconArrow, IconDownload, IconGitHub } from "./Icons";
import type { Faq } from "@/lib/content";
import { guidePath, guides } from "@/lib/guides";
import { breadcrumbLd } from "@/lib/seo";
import { site } from "@/lib/site";

export type Crumb = { name: string; path: string };

export function PageHero({
  crumbs,
  title,
  lede,
  meta,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lede?: ReactNode;
  meta?: ReactNode;
}) {
  const last = crumbs.length - 1;
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              {crumbs.map((c, i) =>
                i === last ? (
                  <li key={c.path} aria-current="page">
                    {c.name}
                  </li>
                ) : (
                  <li key={c.path}>
                    <a href={c.path}>{c.name}</a>
                  </li>
                ),
              )}
            </ol>
          </nav>
          <h1>{title}</h1>
          {lede ? <p className="lede">{lede}</p> : null}
          {meta ? <p className="page-meta">{meta}</p> : null}
        </div>
      </section>
    </>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            <h3>{item.q}</h3>
          </summary>
          <div className="faq-a">
            {item.a.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Links to the other guides and the comparison page, for the bottom of a guide. */
export function Related({ current }: { current?: string }) {
  const others = guides.filter((g) => g.slug !== current);
  return (
    <nav className="related" aria-labelledby="related-title">
      <h2 id="related-title">Related</h2>
      <ul className="link-list">
        {others.map((g) => (
          <li key={g.slug}>
            <a href={guidePath(g.slug)}>{g.short}</a>
            <span>{g.description}</span>
          </li>
        ))}
        {current !== "alternatives" ? (
          <li>
            <a href="/alternatives">Multi Claude vs Parall and other tools</a>
            <span>A fair comparison of the ways to run more than one Claude account on a Mac.</span>
          </li>
        ) : null}
        <li>
          <a href="/docs">Multi Claude documentation</a>
          <span>Every feature, the command line, files and folders, and troubleshooting.</span>
        </li>
      </ul>
    </nav>
  );
}

/** The download box: what you need, and the two buttons. */
export function GetApp({ children }: { children?: ReactNode }) {
  return (
    <div className="callout">
      <p>
        <strong>{site.name}</strong> is free and open source (MIT). It needs macOS 14 or later and Claude Desktop in{" "}
        <code>/Applications</code>. {children}
      </p>
      <p className="btn-row getapp-row">
        <a className="btn btn-primary btn-sm" href={site.download}>
          <IconDownload className="btn-icon" />
          Download MultiClaude.zip
        </a>
        <a className="btn btn-outline btn-sm" href={site.repo}>
          <IconGitHub className="btn-icon" />
          Source on GitHub
        </a>
        <a className="text-link" href="/docs#install">
          Install notes <IconArrow className="inline-arrow" />
        </a>
      </p>
    </div>
  );
}
