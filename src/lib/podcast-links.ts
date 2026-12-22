// Single source of truth for every Sfumato Podcast / Substack link on the site.
// To change a link, edit it here only.

export const LINKS = {
  substackHome: "https://sfumatosociety.substack.com",
  substackPodcast: "https://sfumatosociety.substack.com/podcast",
  spotifyShow: "https://open.spotify.com/show/15TBDqeic7Dg8PXMnVZxPm",
  applePodcasts: "https://podcasts.apple.com/us/podcast/sfumato-podcast/id6848751081",
  communityChat: "https://open.substack.com/pub/sfumatosociety/chat",
  instagram: "https://www.instagram.com/sfumatosociety/",
} as const;

export const FEEDS = {
  podcast: "https://api.substack.com/feed/podcast/3062788.rss",
  posts: "https://sfumatosociety.substack.com/feed",
} as const;

// Episode post slug (the part after /p/ in the Substack URL) -> written article URL.
// Add one line per new episode that has a companion article.
// If an episode is not listed, the "Leer el artículo" link simply doesn't show.
export const EPISODE_ARTICLES: Record<string, string> = {
  "cinco-siglos-cronicas-de-habitar": "https://sfumatosociety.substack.com/p/el-pendulo-cinco-siglos-de-arte",
};

export type Episode = {
  title: string;
  series: string;
  durationMin: number | null;
  description: string;
  cover: string | null;
  link: string;
  spotifyLink: string;
  articleLink: string | null;
};

export type Article = {
  title: string;
  link: string;
  image: string | null;
};

// Shown when the Substack podcast feed can't be read.
export const FALLBACK_EPISODE: Episode = {
  title: "Cinco siglos · Crónicas de habitar",
  series: "Crónicas de habitar",
  durationMin: 47,
  description: "Un viaje de 500 años por la historia del arte para entender hacia dónde soplan los vientos en 2027.",
  cover: "/assets/episodes/cinco-siglos.webp",
  link: "https://sfumatosociety.substack.com/p/cinco-siglos-cronicas-de-habitar",
  spotifyLink: "https://open.spotify.com/episode/1gKskGwbT4kfcgRWvx1ADe",
  articleLink: "https://sfumatosociety.substack.com/p/el-pendulo-cinco-siglos-de-arte",
};

export const FALLBACK_COVER = "/assets/episodes/cinco-siglos.webp";
