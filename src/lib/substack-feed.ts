// Reads Sfumato's public Substack feeds (podcast + posts) and turns them into
// the data the home page strip needs. Each feed fails independently: a broken
// podcast feed falls back to episode 1, a broken posts feed yields no articles.

import { XMLParser } from "fast-xml-parser";
import {
  EPISODE_ARTICLES,
  FALLBACK_EPISODE,
  FEEDS,
  LINKS,
  type Article,
  type Episode,
} from "./podcast-links";

export const MAX_ARTICLES = 4;
export const REVALIDATE_SECONDS = 3600;

export type LatestFromSubstack = {
  episode: Episode;
  articles: Article[];
};

type FeedItem = Record<string, unknown>;

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

export function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

function text(value: unknown): string {
  if (typeof value === "string") return decodeEntities(value).trim();
  if (typeof value === "number") return String(value);
  return "";
}

function stripHtml(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function firstSentence(plain: string): string {
  const match = plain.match(/^.*?[.!?…](\s|$)/);
  return (match ? match[0] : plain).trim();
}

/** Slug of a Substack post URL: the path segment after /p/. */
export function postSlug(url: string): string | null {
  const match = url.match(/\/p\/([^/?#]+)/);
  return match ? match[1] : null;
}

function parseItems(xml: string): FeedItem[] {
  if (!xml.trim().startsWith("<")) throw new Error("Not XML");
  const doc = parser.parse(xml);
  const channel = doc?.rss?.channel;
  if (!channel) throw new Error("Not an RSS feed");
  const items = channel.item;
  if (!items) return [];
  return (Array.isArray(items) ? items : [items]) as FeedItem[];
}

function isAudio(item: FeedItem): boolean {
  const enclosure = item.enclosure as Record<string, string> | undefined;
  return typeof enclosure?.["@_type"] === "string" && enclosure["@_type"].startsWith("audio/");
}

function parseDuration(value: unknown): number | null {
  const raw = text(value);
  if (!raw) return null;
  const parts = raw.split(":").map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return null;
  const seconds = parts.reduce((total, n) => total * 60 + n, 0);
  return seconds > 0 ? Math.round(seconds / 60) : null;
}

function seriesFromTitle(title: string): string {
  const idx = title.lastIndexOf("·");
  return idx === -1 ? "" : title.slice(idx + 1).trim();
}

/** Post subtitles (the posts feed description), keyed by slug. */
export function subtitlesBySlug(postsXml: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const item of parseItems(postsXml)) {
    const slug = postSlug(text(item.link));
    const subtitle = text(item.description);
    if (slug && subtitle) map.set(slug, subtitle);
  }
  return map;
}

/** Latest episode from the podcast feed. Throws when there is no usable episode. */
export function parseLatestEpisode(podcastXml: string, subtitles: Map<string, string> = new Map()): Episode {
  const item = parseItems(podcastXml).find((it) => text(it.title) && text(it.link));
  if (!item) throw new Error("Podcast feed has no episodes");

  const title = text(item.title);
  const link = text(item.link);
  const slug = postSlug(link);
  const image = item["itunes:image"] as Record<string, string> | undefined;
  const description =
    (slug && subtitles.get(slug)) || firstSentence(stripHtml(text(item.description)));

  return {
    title,
    series: seriesFromTitle(title),
    durationMin: parseDuration(item["itunes:duration"]),
    description,
    cover: image?.["@_href"] || null,
    link,
    // The feed has no per-episode Spotify link; the show page is always right.
    spotifyLink: slug === postSlug(FALLBACK_EPISODE.link) ? FALLBACK_EPISODE.spotifyLink : LINKS.spotifyShow,
    articleLink: (slug && EPISODE_ARTICLES[slug]) || null,
  };
}

/** Most recent written posts, excluding every podcast episode. */
export function parseArticles(postsXml: string, max = MAX_ARTICLES): Article[] {
  return parseItems(postsXml)
    .filter((item) => !isAudio(item) && text(item.title) && text(item.link))
    .slice(0, max)
    .map((item) => {
      const enclosure = item.enclosure as Record<string, string> | undefined;
      const isImage = enclosure?.["@_type"]?.startsWith("image/");
      return {
        title: text(item.title),
        link: text(item.link),
        image: isImage && enclosure?.["@_url"] ? enclosure["@_url"] : null,
      };
    });
}

type Fetcher = (url: string) => Promise<Response>;

const defaultFetcher: Fetcher = (url) => fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });

async function readFeed(url: string, fetcher: Fetcher): Promise<string> {
  const res = await fetcher(url);
  if (!res.ok) throw new Error(`Feed ${url} responded ${res.status}`);
  return res.text();
}

export async function getLatestFromSubstack(fetcher: Fetcher = defaultFetcher): Promise<LatestFromSubstack> {
  const [podcastResult, postsResult] = await Promise.allSettled([
    readFeed(FEEDS.podcast, fetcher),
    readFeed(FEEDS.posts, fetcher),
  ]);

  let articles: Article[] = [];
  let subtitles = new Map<string, string>();
  if (postsResult.status === "fulfilled") {
    try {
      articles = parseArticles(postsResult.value);
      subtitles = subtitlesBySlug(postsResult.value);
    } catch {
      articles = [];
    }
  }

  let episode: Episode = FALLBACK_EPISODE;
  if (podcastResult.status === "fulfilled") {
    try {
      episode = parseLatestEpisode(podcastResult.value, subtitles);
    } catch {
      episode = FALLBACK_EPISODE;
    }
  }

  return { episode, articles };
}
