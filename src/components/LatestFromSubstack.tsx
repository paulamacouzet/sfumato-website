"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "./LanguageContext";
import { FALLBACK_COVER, LINKS } from "../lib/podcast-links";
import type { LatestFromSubstack as LatestData } from "../lib/substack-feed";

const COPY = {
  es: {
    newEpisode: "Nuevo episodio",
    listenOn: "Escúchalo en",
    readArticle: "Leer el artículo",
    latest: "Lo último en Substack",
    seeAll: "Ver todo en Substack",
    newTab: "(se abre en una pestaña nueva)",
    min: "min",
    articlesLabel: "Artículos recientes",
  },
  en: {
    newEpisode: "New episode",
    listenOn: "Listen on",
    readArticle: "Read the article",
    latest: "Latest on Substack",
    seeAll: "See everything on Substack",
    newTab: "(opens in a new tab)",
    min: "min",
    articlesLabel: "Recent articles",
  },
};

const PILL =
  "inline-flex items-center justify-center h-[44px] px-5 rounded-full border-[1.5px] border-[#1A1A1A] text-[14px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]";
// "!" beats the global `a { color }` rule in globals.css.
const PILL_FILLED = `${PILL} bg-[#1A1A1A] text-white! hover:bg-transparent hover:text-[#1A1A1A]!`;
const PILL_OUTLINED = `${PILL} bg-white text-[#1A1A1A]! hover:bg-[#1A1A1A] hover:text-white!`;
const LABEL = "text-[13px] tracking-[0.12em] uppercase text-[#8A8A8A] text-center";

function ExternalLink({
  href,
  className,
  children,
  newTab,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  newTab: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}

export function LatestFromSubstack({ data }: { data: LatestData }) {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const { episode, articles } = data;

  const tag = [episode.series, episode.durationMin ? `${episode.durationMin} ${t.min}` : ""]
    .filter(Boolean)
    .join(" · ");

  return (
    <section id="nuevo-episodio" className="w-full bg-[#f8f6ee] text-[#1A1A1A] py-16">
      <div className="mx-auto w-full max-w-[1320px] px-7 box-border">
        <p className={LABEL}>{t.newEpisode}</p>

        {/* Featured episode */}
        <article className="mx-auto mt-6 max-w-[960px] bg-white border-[1.5px] border-[#1A1A1A] rounded-[24px] p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-10 md:items-center">
          <div className="relative w-full md:w-[40%] md:flex-none aspect-square rounded-[16px] overflow-hidden bg-[#f8f6ee]">
            <Image
              src={episode.cover || FALLBACK_COVER}
              alt={episode.title}
              fill
              sizes="(max-width: 768px) 85vw, 384px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-3 min-w-0">
            {tag && <p className="text-[13px] font-medium text-[#555555]">{tag}</p>}
            <h2 className="m-0 text-[clamp(22px,3vw,30px)] font-semibold leading-[1.2] tracking-[-0.01em] line-clamp-3">
              {episode.title}
            </h2>
            {episode.description && (
              <p className="m-0 text-[15px] leading-[1.6] text-[#555555] line-clamp-2">{episode.description}</p>
            )}

            <p className="mt-2 text-[13px] text-[#8A8A8A]">{t.listenOn}</p>
            <div className="flex flex-wrap gap-2.5">
              <ExternalLink href={episode.spotifyLink} className={PILL_FILLED} newTab={t.newTab}>
                Spotify
              </ExternalLink>
              <ExternalLink href={LINKS.applePodcasts} className={PILL_OUTLINED} newTab={t.newTab}>
                Apple Podcasts
              </ExternalLink>
              <ExternalLink href={episode.link} className={PILL_OUTLINED} newTab={t.newTab}>
                Substack
              </ExternalLink>
            </div>

            {episode.articleLink && (
              <ExternalLink
                href={episode.articleLink}
                className="mt-1 self-start text-[14px] font-medium underline underline-offset-4 decoration-[1.5px] hover:text-[#555555] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
                newTab={t.newTab}
              >
                {t.readArticle} →
              </ExternalLink>
            )}
          </div>
        </article>

        {/* Recent articles */}
        {articles.length > 0 && (
          <div className="mx-auto mt-12 max-w-[960px]">
            <p className={LABEL}>{t.latest}</p>
            <div
              role="region"
              aria-label={t.articlesLabel}
              tabIndex={0}
              className="relative mt-6 flex md:grid md:grid-cols-4 flex-nowrap overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none gap-5 pb-4 md:pb-0 hide-scrollbar focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1A1A] rounded-[8px]"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {articles.map((a) => (
                <ExternalLink
                  key={a.link}
                  href={a.link}
                  newTab={t.newTab}
                  className="group flex-none w-[62vw] max-w-[240px] md:w-auto md:max-w-none snap-start flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A1A1A] rounded-[8px]"
                >
                  <div className="relative w-full aspect-[3/2] rounded-[50%] overflow-hidden bg-[#e9e4d3] transition-transform duration-300 group-hover:-translate-y-1">
                    {a.image && (
                      <Image
                        src={a.image}
                        alt={a.title}
                        fill
                        sizes="(max-width: 768px) 62vw, 230px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <span className="text-[14px] font-medium leading-[1.4] text-center line-clamp-2 group-hover:underline underline-offset-4">
                    {a.title}
                  </span>
                </ExternalLink>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <ExternalLink
            href={LINKS.substackHome}
            className="text-[14px] font-medium underline underline-offset-4 decoration-[1.5px] hover:text-[#555555] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
            newTab={t.newTab}
          >
            {t.seeAll} →
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
