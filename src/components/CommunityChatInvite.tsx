import { LINKS } from "../lib/podcast-links";

const COPY = {
  es: {
    note: "La comunidad platica en el chat de Substack. Al entrar, puede que te pida confirmar tu correo.",
    cta: "Entra al chat de la comunidad",
    newTab: "(se abre en una pestaña nueva)",
  },
  en: {
    note: "The community hangs out in the Substack chat. It may ask you to confirm your email first.",
    cta: "Join the community chat",
    newTab: "(opens in a new tab)",
  },
};

/** Shown after someone subscribes: invites them into the free Substack chat. */
export function CommunityChatInvite({ lang }: { lang: string }) {
  const t = COPY[lang === "en" ? "en" : "es"];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
      <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "#555555", textWrap: "pretty" }}>{t.note}</p>
      <a
        href={LINKS.communityChat}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center min-h-[44px] rounded-full border-[1.5px] border-[#1A1A1A] bg-[#1A1A1A] px-6 text-[14px] font-semibold text-white! transition-colors duration-200 hover:bg-transparent hover:text-[#1A1A1A]! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
      >
        {t.cta}
        <span className="sr-only"> {t.newTab}</span>
      </a>
    </div>
  );
}
