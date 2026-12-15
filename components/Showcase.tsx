"use client";

import { useLang } from "@/lib/i18n";
import { showcaseSites, type ShowcaseSite } from "@/lib/showcase";
import { useSpotlight } from "@/lib/hooks";
import Reveal from "./Reveal";
import { SectionHead } from "./About";

function ShowcaseCard({ site }: { site: ShowcaseSite }) {
  const { lang, t } = useLang();

  return (
    <div className="spotlight-card hairline group flex h-full flex-col rounded-2xl bg-surface/85 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="chip rounded border border-line bg-tint/[0.03] px-1.5 py-0.5 text-dim">
          {site.niche[lang]}
        </span>
        <span className="chip rounded border border-accent/25 bg-accent/[0.08] px-1.5 py-0.5 text-accent">
          {t.showcase.conceptBadge}
        </span>
      </div>
      <h3 className="font-display text-[17px] font-bold tracking-tight text-fog transition-colors group-hover:text-accent">
        {site.name}
      </h3>
      <p className="mt-1.5 flex-1 text-[13.5px] text-muted">{site.city}</p>
      <div className="mt-4 border-t border-line pt-3.5">
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display inline-flex items-center gap-2 text-[13.5px] font-semibold text-accent transition-colors hover:text-accent"
        >
          {t.showcase.viewLive}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M7 7h10v10" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function Showcase() {
  const { t } = useLang();
  const rootRef = useSpotlight<HTMLDivElement>();

  return (
    <div ref={rootRef} className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <SectionHead eyebrow={t.showcase.eyebrow} title={t.showcase.title} />
      <Reveal delay={100}>
        <p className="mt-3 max-w-2xl text-[15px] text-muted">{t.showcase.subtitle}</p>
        <p className="chip mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-tint/[0.03] px-3 py-1 text-dim">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
          {t.showcase.countLabel.replace("{n}", String(showcaseSites.length))}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {showcaseSites.map((site) => (
          <div key={site.slug} role="listitem" className="reveal is-visible">
            <ShowcaseCard site={site} />
          </div>
        ))}
      </div>
    </div>
  );
}
