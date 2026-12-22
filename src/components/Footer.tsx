"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { LINKS } from "../lib/podcast-links";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      style={{
        position: "relative",
        zIndex: 20,
        background: "#FFFFFF",
        width: "calc(100% - 64px)",
        maxWidth: "none",
        boxSizing: "border-box",
        margin: "0 auto",
        padding: "40px 0 40px",
        borderTop: "1.5px solid #1A1A1A",
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "13px",
        color: "#555555",
      }}
    >
      <span>© 2026 Sfumato Society</span>
      <div style={{ display: "flex", flexWrap: "wrap", columnGap: "clamp(12px, 3vw, 24px)", rowGap: "10px", whiteSpace: "nowrap" }}>
        <Link href="/about" style={{ color: "#1A1A1A" }}>
          {t.navPaula}
        </Link>
        <Link href="/contact" style={{ color: "#1A1A1A" }}>
          {t.navContact}
        </Link>
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A" }}>
          IG
        </a>
        <a href={LINKS.substackHome} target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A" }}>
          Substack
        </a>
        <a href={LINKS.spotifyShow} target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A" }}>
          Spotify
        </a>
        <a href={LINKS.applePodcasts} target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A" }}>
          Apple Podcasts
        </a>
      </div>
    </footer>
  );
}
