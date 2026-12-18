import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FALLBACK_EPISODE, FEEDS, LINKS } from "./podcast-links";
import {
  getLatestFromSubstack,
  parseArticles,
  parseLatestEpisode,
  postSlug,
  subtitlesBySlug,
} from "./substack-feed";

const fixture = (name: string) => readFileSync(join(__dirname, "__fixtures__", name), "utf8");
const PODCAST = fixture("podcast.rss");
const POSTS = fixture("posts.rss");

function rss(items: string): string {
  return `<?xml version="1.0"?><rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel><title>t</title>${items}</channel></rss>`;
}

function fakeFetcher(responses: Record<string, Response | Error>) {
  return async (url: string) => {
    const r = responses[url];
    if (r instanceof Error) throw r;
    return r.clone();
  };
}

const ok = (body: string) => new Response(body, { status: 200 });

describe("parseLatestEpisode", () => {
  it("reads episode 1 from the real podcast feed", () => {
    const ep = parseLatestEpisode(PODCAST, subtitlesBySlug(POSTS));
    expect(ep.title).toBe("Cinco siglos · Crónicas de habitar");
    expect(ep.series).toBe("Crónicas de habitar");
    expect(ep.durationMin).toBe(47);
    expect(ep.cover).toMatch(/^https:\/\/substackcdn\.com\//);
    expect(ep.link).toBe("https://sfumatosociety.substack.com/p/cinco-siglos-cronicas-de-habitar");
    expect(ep.description).toBe(
      "Un viaje de 500 años por la historia del arte para entender hacia dónde soplan los vientos en 2027.",
    );
    expect(ep.articleLink).toBe("https://sfumatosociety.substack.com/p/el-pendulo-cinco-siglos-de-arte");
    expect(ep.spotifyLink).toBe(FALLBACK_EPISODE.spotifyLink);
  });

  it("picks a newer episode prepended to the feed (AE1)", () => {
    const newer = `<item><title><![CDATA[Episodio dos · Citas a destiempo]]></title><link>https://sfumatosociety.substack.com/p/episodio-dos</link><description><![CDATA[<p>Una cita con Leonora. Y más.</p>]]></description><itunes:duration>3600</itunes:duration></item>`;
    const xml = PODCAST.replace("<item>", `${newer}<item>`);
    const ep = parseLatestEpisode(xml);
    expect(ep.title).toBe("Episodio dos · Citas a destiempo");
    expect(ep.series).toBe("Citas a destiempo");
    expect(ep.durationMin).toBe(60);
    expect(ep.description).toBe("Una cita con Leonora.");
    expect(ep.spotifyLink).toBe(LINKS.spotifyShow);
    expect(ep.articleLink).toBeNull();
    expect(ep.cover).toBeNull();
  });

  it("keeps the whole title and an empty series when there is no '·'", () => {
    const ep = parseLatestEpisode(
      rss(`<item><title>Especial de invierno</title><link>https://sfumatosociety.substack.com/p/especial</link></item>`),
    );
    expect(ep.title).toBe("Especial de invierno");
    expect(ep.series).toBe("");
    expect(ep.durationMin).toBeNull();
  });

  it("matches the article map by slug even with a query string or trailing slash", () => {
    const xml = PODCAST.replace(
      "https://sfumatosociety.substack.com/p/cinco-siglos-cronicas-de-habitar<",
      "https://sfumatosociety.substack.com/p/cinco-siglos-cronicas-de-habitar/?utm_source=rss<",
    );
    expect(parseLatestEpisode(xml).articleLink).toBe(FALLBACK_EPISODE.articleLink);
  });

  it("throws on a feed with no episodes", () => {
    expect(() => parseLatestEpisode(rss(""))).toThrow();
  });
});

describe("parseArticles", () => {
  it("excludes podcast episodes and starts with El péndulo (AE2)", () => {
    const articles = parseArticles(POSTS);
    expect(articles.map((a) => a.title)).not.toContain("Cinco siglos · Crónicas de habitar");
    expect(articles[0].title).toBe("El péndulo: lo que cinco siglos de arte nos dicen sobre 2027");
  });

  it("returns at most 4 articles, newest first, with title, link and image", () => {
    const articles = parseArticles(POSTS);
    expect(articles).toHaveLength(4);
    for (const a of articles) {
      expect(a.title).not.toBe("");
      expect(a.link).toMatch(/^https:\/\/sfumatosociety\.substack\.com\/p\//);
      expect(a.image).toMatch(/^https:\/\//);
    }
  });

  it("keeps an article without an image enclosure, with a null image", () => {
    const articles = parseArticles(
      rss(`<item><title>Sin imagen</title><link>https://sfumatosociety.substack.com/p/sin-imagen</link></item>`),
    );
    expect(articles).toEqual([
      { title: "Sin imagen", link: "https://sfumatosociety.substack.com/p/sin-imagen", image: null },
    ]);
  });
});

describe("postSlug", () => {
  it("extracts the slug after /p/", () => {
    expect(postSlug("https://x.substack.com/p/hola-mundo?utm=1")).toBe("hola-mundo");
    expect(postSlug("https://x.substack.com/podcast")).toBeNull();
  });
});

describe("getLatestFromSubstack", () => {
  it("uses both feeds when they work", async () => {
    const result = await getLatestFromSubstack(fakeFetcher({ [FEEDS.podcast]: ok(PODCAST), [FEEDS.posts]: ok(POSTS) }));
    expect(result.episode.title).toBe("Cinco siglos · Crónicas de habitar");
    expect(result.articles).toHaveLength(4);
  });

  it("falls back to episode 1 and no articles when both feeds fail (AE3)", async () => {
    const result = await getLatestFromSubstack(
      fakeFetcher({ [FEEDS.podcast]: new Error("offline"), [FEEDS.posts]: ok("<html>not xml") }),
    );
    expect(result).toEqual({ episode: FALLBACK_EPISODE, articles: [] });
  });

  it("keeps real articles when only the podcast feed fails", async () => {
    const result = await getLatestFromSubstack(
      fakeFetcher({ [FEEDS.podcast]: new Error("offline"), [FEEDS.posts]: ok(POSTS) }),
    );
    expect(result.episode).toEqual(FALLBACK_EPISODE);
    expect(result.articles).toHaveLength(4);
  });

  it("keeps the real episode when only the posts feed fails", async () => {
    const result = await getLatestFromSubstack(
      fakeFetcher({ [FEEDS.podcast]: ok(PODCAST), [FEEDS.posts]: new Error("offline") }),
    );
    expect(result.episode.link).toBe(FALLBACK_EPISODE.link);
    expect(result.episode.cover).toMatch(/substackcdn/);
    expect(result.articles).toEqual([]);
  });

  it("treats a 500 response from the podcast feed as a failure", async () => {
    const result = await getLatestFromSubstack(
      fakeFetcher({
        [FEEDS.podcast]: new Response(PODCAST, { status: 500 }),
        [FEEDS.posts]: ok(POSTS),
      }),
    );
    expect(result.episode).toEqual(FALLBACK_EPISODE);
  });

  it("treats a valid podcast feed with zero items as a failure", async () => {
    const result = await getLatestFromSubstack(fakeFetcher({ [FEEDS.podcast]: ok(rss("")), [FEEDS.posts]: ok(POSTS) }));
    expect(result.episode).toEqual(FALLBACK_EPISODE);
  });
});
