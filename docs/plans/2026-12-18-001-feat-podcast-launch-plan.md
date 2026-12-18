---
title: Lanzamiento del podcast en la web - Plan
type: feat
date: 2026-12-18
topic: podcast-launch
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
---

# Lanzamiento del podcast en la web - Plan

## Goal Capsule

- **Objetivo:** Que la web de Sfumato diga que el podcast ya salió, muestre lo último publicado en Substack sin trabajo manual y haga evidente cómo unirse a la comunidad.
- **Autoridad de producto:** Paula Macouzet. El diseño actual se conserva; cualquier cambio de diseño fuera de este documento se le propone antes. Repo conventions (`AGENTS.md`: read `node_modules/next/dist/docs/` before writing Next.js code) override plan detail.
- **Bloqueos abiertos:** Ninguno.
- **Trabajo en:** branch `feat/podcast-launch` del repo `sfumato-website`. Units U1–U5 in dependency order.
- **Stop conditions:** Stop and ask Paula before any visual change not described here, before pushing to GitHub, and before anything reaches production (sfumatosociety.com on Vercel). The deliverable ends with Paula reviewing the site locally (`npm run dev`).
- **Product Contract preservation:** changed: Key Decisions "Diseño casi intacto" — clarified that the hero scroll is shortened (already agreed in dialogue). Outstanding Questions resolved in place under Key Technical Decisions.

---

## Product Contract

### Summary

Quitamos el "Octubre 2026" del hero y agregamos, justo debajo, una franja que se actualiza sola desde Substack: el último episodio en grande con botones para escucharlo y una fila de artículos recientes. Un botón "Únete" siempre visible arriba lleva a la suscripción, y al suscribirse se invita a entrar al chat de la comunidad en Substack.

### Problem Frame

El primer episodio de Sfumato Podcast («Cinco siglos · Crónicas de habitar») salió el 16 de diciembre de 2026, pero la web todavía anuncia el lanzamiento para "Octubre 2026" y no tiene ningún enlace a Spotify ni a Apple Podcasts. Unirse a la comunidad está repartido en tres lugares (caja de correo, botón al final de The Society, enlace del menú) y ninguno se ve desde arriba de la página. Hoy casi nadie visita la web; Paula quiere tenerla lista para empezar a mandar gente desde Instagram y sus episodios.

### Key Decisions

- **Substack es la casa; la web es la vitrina.** La web muestra lo más reciente y manda a Substack para ver todo. No hay archivo propio de episodios en la web, para que Paula nunca tenga que actualizarla a mano.
- **Contenido automático desde Substack.** La franja lee los feeds públicos de Substack (podcast y publicaciones) y se refresca más o menos cada hora. Paula preguntó por cada semana; se eligió cada hora porque el costo es prácticamente el mismo y un episodio nuevo aparece el mismo día.
- **Diseño casi intacto.** El hero conserva su animación (logo → párrafo 1 → párrafo 2); solo desaparece el paso final de la fecha y el scroll del hero se acorta para no dejar un tramo vacío. Series, Valores y The Society no se mueven.
- **Formato B (elegido en bocetos):** episodio más reciente destacado arriba y artículos recientes en una fila más discreta abajo. Boceto guardado en `docs/plans/2026-12-18-podcast-launch-sketches.html` (opción B).
- **Botones de plataforma al programa, Substack al episodio.** El feed no trae el enlace de cada episodio en Spotify o Apple, así que esos botones llevan a la página del programa, que siempre es correcta. El botón de Substack lleva al episodio específico.

### Requirements

**Hero**

- R1. El hero ya no muestra "Octubre 2026" en ningún idioma; la animación termina en el párrafo 2.
- R2. No queda en el sitio ningún texto de "coming soon", "próximamente" o fecha de lanzamiento del podcast.

**Franja "Nuevo episodio" (debajo del hero)**

- R3. Muestra el episodio más reciente del podcast con su portada, nombre de la serie, duración, título y descripción corta.
- R4. El episodio destacado tiene botones "Escúchalo en" Spotify, Apple Podcasts y Substack, más "Leer el artículo" cuando el episodio tiene artículo.
- R5. Debajo, una fila con los artículos más recientes de Substack (portada, título), cada uno enlazado a su publicación.
- R6. La fila de artículos no repite el episodio que ya está destacado.
- R7. Un enlace "Ver todo en Substack" lleva a la página de Substack.
- R8. Cuando Paula publica un episodio o artículo nuevo en Substack, la franja se actualiza sola, sin cambios en el código.
- R9. Si Substack no responde, la franja sigue mostrando contenido (el último conocido o, como mínimo, el episodio 1 con sus enlaces) y la página nunca se rompe.

**Comunidad**

- R10. Un botón "Únete" siempre visible en el encabezado, en computadora y en celular, que abre la ventana de suscripción por correo que ya existe.
- R11. Al suscribirse, el mensaje de bienvenida incluye un botón "Entra al chat de la comunidad" que lleva al chat de Substack.
- R12. El botón de The Society y la caja de correo de la portada siguen funcionando y llevan a la misma suscripción.
- R13. La caja de correo de la portada cambia de idioma al tocar ES/EN, igual que el resto de la página.

**Enlaces, idioma y redes**

- R14. Spotify y Apple Podcasts aparecen junto a Instagram y Substack en el pie de página y en Contacto.
- R15. Todos los enlaces de plataformas viven en un solo lugar del código para que cambiarlos sea una edición única.
- R16. Los textos fijos nuevos ("Nuevo episodio", "Escúchalo en", "Únete", etc.) existen en español e inglés; el contenido que viene de Substack se muestra tal cual (en español).
- R17. La descripción para buscadores y redes (lo que se ve al compartir el link) menciona que el podcast ya está disponible.

### Acceptance Examples

- AE1. **Covers R8.** **Given** Paula publica el episodio 2 en Substack, **when** alguien abre la web unas horas después, **then** el episodio 2 aparece destacado y "Cinco siglos" ya no está arriba.
- AE2. **Covers R6.** **Given** el episodio más reciente también aparece como publicación en Substack, **when** se arma la fila de artículos, **then** esa publicación no aparece repetida.
- AE3. **Covers R9.** **Given** Substack no responde, **when** alguien abre la web, **then** la franja muestra el último contenido conocido (o el episodio 1) y el resto de la página carga normal.
- AE4. **Covers R10, R11.** **Given** una visitante en celular, **when** toca "Únete" y deja su correo, **then** ve el mensaje de bienvenida con el botón para entrar al chat.

### Scope Boundaries

- Página propia con el archivo completo de episodios: vive en Substack.
- Reproductor de audio dentro de la web: por ahora los botones llevan a la app de cada quien. Se puede agregar después.
- Traducción al inglés del contenido de Substack.
- Reordenar o rediseñar Series, Valores o The Society.
- Publicar en producción: no se sube nada a la web pública sin que Paula lo vea primero en su computadora y lo apruebe.

### Dependencies / Assumptions

- Los feeds públicos de Substack siguen disponibles: el del podcast trae título, descripción, duración, portada y enlace de cada episodio; el de publicaciones trae los artículos (verificado el 2026-12-18).
- La web está en Vercel (verificado), que permite refrescar el contenido cada hora sin costo relevante.
- Apple Podcasts ya aprobó el programa: Paula dio el enlace del programa en Apple.

### Sources

**Enlaces oficiales**

- Substack (suscribirse): https://sfumatosociety.substack.com
- Podcast en Substack: https://sfumatosociety.substack.com/podcast
- Spotify (programa): https://open.spotify.com/show/15TBDqeic7Dg8PXMnVZxPm
- Spotify (episodio 1): https://open.spotify.com/episode/1gKskGwbT4kfcgRWvx1ADe
- Apple Podcasts: https://podcasts.apple.com/us/podcast/sfumato-podcast/id6848751081
- Episodio 1 en Substack: https://sfumatosociety.substack.com/p/cinco-siglos-cronicas-de-habitar
- Artículo del episodio 1: https://sfumatosociety.substack.com/p/el-pendulo-cinco-siglos-de-arte
- Chat de la comunidad: https://open.substack.com/pub/sfumatosociety/chat
- Feed del podcast: https://api.substack.com/feed/podcast/3062788.rss
- Feed de publicaciones: https://sfumatosociety.substack.com/feed

**Dónde está hoy en el código**

- "Octubre 2026" del hero: `src/app/page.tsx` (bloque "Launch Date" y las imágenes `public/assets/Octubre2026_ESP_v2.webp` / `October2026_ENG_v2.webp`).
- Encabezado: `src/components/Header.tsx`. Pie de página: `src/components/Footer.tsx`. Contacto: `src/app/contact/page.tsx`.
- Ventana de suscripción: `src/components/SubscribeModal.tsx` (se abre con `#subscribe`).
- Caja de correo de la portada con el error de idioma: `src/components/HomeSubscribe.tsx` (lee el idioma directo de `localStorage` en vez del contexto de idioma).
- Metadatos para redes: `src/app/layout.tsx`.

**Material**

- Portada del episodio 1 (1400×1400): carpeta de Obsidian de Paula, `Sfumato/Episodios/El Pendulo/portada podcast Sfumato.jpg`.
- Textos de publicación del episodio: `Sfumato audio/El Pendulo/PUBLICACION - textos.md` (fuera del repo).

---

## Planning Contract

### Key Technical Decisions

Format follows Paula's architecture-decision convention: Context → Decision → Alternatives discarded → Consequences.

- KTD1. **Read Substack on the server with hourly revalidation.**
  - **Context:** The home page (`src/app/page.tsx`) is a client component, so it cannot fetch on the server. Next 16 here does not enable `cacheComponents`, so the "previous model" caching applies (`node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md`).
  - **Decision:** Make `src/app/page.tsx` a thin server component that fetches both feeds with `next: { revalidate: 3600 }` and passes plain data to the existing client page, moved to `src/components/HomePage.tsx`.
  - **Alternatives discarded:** Fetching from the browser (Substack feeds do not allow cross-origin reads and every visitor would hit Substack); a webhook-triggered rebuild (Substack has no publish webhook); weekly revalidation (Paula asked; cost is the same and new episodes would lag up to 7 days).
  - **Consequences:** New content appears within about an hour of publishing. The visible page is unchanged; only its internal structure splits into server and client parts.
- KTD2. **Parse RSS with a small XML parser, isolated in one module.**
  - **Context:** No XML parser exists in the repo. Substack feeds wrap text in CDATA and carry iTunes tags.
  - **Decision:** Add `fast-xml-parser` and put all feed logic in `src/lib/substack-feed.ts`, which returns typed `Episode` and `Article` objects.
  - **Alternatives discarded:** Regex parsing (fragile against CDATA, attributes and entity escapes); a full RSS library (more weight than needed).
  - **Consequences:** One place to fix if Substack changes its feed. This module is the only part with automated tests.
- KTD3. **Fail soft to episode 1.**
  - **Context:** R9 requires the page never to break. Throwing inside a revalidation would keep the stale page, but throwing during `next build` would fail the deploy.
  - **Decision:** Each feed fails independently. A feed "fails" when the fetch throws, the response is not OK (`!res.ok`, e.g. 403/429/5xx or an HTML challenge page), the XML does not parse, or it yields zero usable items. A failed podcast feed uses the episode 1 fallback for `latestEpisode`; a failed posts feed yields an empty article list (the row hides itself). A good feed is never discarded because the other failed. Non-OK responses are not cached as data.
  - **Alternatives discarded:** Re-throwing to preserve the last good cache (breaks builds when Substack is down at deploy time); one combined fallback for both feeds (throws away content that loaded fine).
  - **Consequences:** This satisfies R9 at its stated minimum (episode 1 with links). During a podcast-feed outage visitors may briefly see episode 1 instead of the latest episode. Acceptable for a showcase site.
- KTD4. **One links module is the single source of truth (R15).**
  - **Decision:** `src/lib/podcast-links.ts` holds the show URLs (Substack, Spotify, Apple, chat, Substack home), the episode 1 fallback data, and a small `EPISODE_ARTICLES` map keyed by episode post slug (the path segment after `/p/`, e.g. `cinco-siglos-cronicas-de-habitar`) to article URL. The feed link's slug is extracted before lookup, so host form, trailing slashes or query strings never break the match.
  - **Consequences:** "Leer el artículo" shows only when the featured episode's URL is in that map. Adding an article link for a future episode is a one-line edit; forgetting it only hides that button.
- KTD5. **Article row excludes every podcast post (R6).** Items in the posts feed whose enclosure is audio (`audio/mpeg`) are episodes and are dropped. The row shows the 4 most recent remaining posts; on mobile it scrolls sideways with snap, mirroring the Series cards.
- KTD6. **Covers come from the feed, with a local fallback.** Episode covers use the item's `itunes:image`; article images use the enclosure image. Allow `substackcdn.com` and `substack-post-media.s3.amazonaws.com` in `images.remotePatterns` in `next.config.ts`. The fallback episode uses a local copy of the 1400×1400 cover converted to webp.
- KTD7. **Platform buttons point to the show, Substack to the episode.** The feed has no per-episode Spotify or Apple URLs. Exception: the episode 1 fallback uses its known Spotify episode URL.
- KTD8. **Hero keeps its animation, minus the date step.** Remove the "Launch Date" block, its images, `dateOpacity`, and the 0.66 term of the collage-2 flash. Paragraph 2 no longer fades out: once faded in it stays at full opacity until the hero releases. Reduce the hero section from 300vh to about 200vh and rescale the p1/p2 thresholds so the p1→p2 crossfade and the first collage flash happen at the same absolute scroll distance as today; paragraph 2 then holds for roughly half a viewport before release. Progress is a fraction of hero height, so these thresholds must be recomputed, not copied. Paula approves the feel locally and can ask for the hold to be longer or shorter.

### High-Level Technical Design

```mermaid
flowchart TB
  A[Substack podcast feed] --> C[substack-feed module]
  B[Substack posts feed] --> C
  C -->|ok| D[server page.tsx, revalidate 1h]
  C -->|error| F[episode 1 fallback from podcast-links]
  F --> D
  D -->|props: latestEpisode, articles| E[HomePage client]
  E --> G[Hero unchanged minus date]
  E --> H[LatestFromSubstack strip]
  E --> I[Series, Subscribe, Values, Society unchanged]
```

### Assumptions

- Substack feed shapes stay as observed on 2026-12-18 (title in CDATA, `itunes:duration` in seconds, `itunes:image`, audio enclosure on podcast posts, image enclosure on articles).
- The test tool added for U2 (Vitest) runs only locally; there is no CI in this repo today. It is a new dev dependency, kept because feed parsing is the one part that can break without any visible code change.

### Risks

- **Substack may throttle Vercel's servers.** Feeds worked from Paula's machine; datacenter IPs are sometimes rate-limited or challenged. If so, production would show the episode 1 fallback. Mitigation: after Paula approves locally, and only with her go-ahead, check the strip once on a Vercel preview deploy before production.

### Deferred to Follow-Up Work

- An embedded audio player on the site.
- Automatic matching of future episodes to their articles.
- Removing the duplicated hard-coded Substack form fields in `HomeSubscribe` and `SubscribeModal` into one shared component.

---

## Implementation Units

### U1. Central links, hero without the date, and share metadata

- **Goal:** Remove every "coming soon" trace and create the single links module.
- **Requirements:** R1, R2, R15, R17
- **Dependencies:** none
- **Files:** `src/lib/podcast-links.ts` (new), `src/app/page.tsx`, `src/app/layout.tsx`, `public/assets/Octubre2026_ESP_v2.webp` and `public/assets/October2026_ENG_v2.webp` (delete), `public/assets/episodes/cinco-siglos.webp` (new, converted from Paula's 1400×1400 cover in her Obsidian vault: `Sfumato/Episodios/El Pendulo/portada podcast Sfumato.jpg`)
- **Approach:** Per KTD4 and KTD8. Update `metadata.description`, `openGraph.description` and `twitter.description` to say Sfumato Podcast is available, in Paula's warm voice. Remove the `date` copy keys and `dateOpacity` logic.
- **Patterns to follow:** Existing `COPY.es` / `COPY.en` objects in `src/app/page.tsx`.
- **Test scenarios:** Test expectation: none -- copy, config and animation timing; verified visually.
- **Verification:** Scrolling the hero in ES and EN shows logo → paragraph 1 → paragraph 2 and then the next section, with no date image and no long empty scroll. A repo-wide search for "Octubre 2026", "October 2026", "coming soon" and "próximamente" in `src/` returns nothing.

### U2. Substack feed reader with tests

- **Goal:** A tested module that turns the two feeds into `latestEpisode` and `articles`.
- **Requirements:** R3, R5, R6, R8, R9
- **Dependencies:** U1 (fallback data lives in the links module)
- **Files:** `src/lib/substack-feed.ts` (new), `src/lib/substack-feed.test.ts` (new), `src/lib/__fixtures__/podcast.rss` and `src/lib/__fixtures__/posts.rss` (new, saved from the real feeds on 2026-12-18), `package.json` (add `fast-xml-parser`, `vitest`, a `test` script), `vitest.config.ts` (new, only if needed)
- **Approach:** Per KTD1–KTD3 and KTD5–KTD7. The fetch layer and the pure parsing functions are separate so tests never hit the network. Series name comes from the title text after "·"; duration converts seconds to whole minutes; descriptions use `itunes:subtitle` or the item subtitle, falling back to the first sentence of the description with HTML stripped.
- **Execution note:** Write the parser tests against the saved fixtures first, then implement.
- **Test scenarios:**
  - Podcast fixture → latest episode title "Cinco siglos · Crónicas de habitar", series "Crónicas de habitar", duration 47 min, cover URL on substackcdn.com, link to the episode post.
  - Covers AE2. Posts fixture → articles exclude "Cinco siglos" (audio enclosure); first article is "El péndulo…".
  - Posts fixture → at most 4 articles, newest first, each with title, link and image.
  - Episode title without "·" → series is empty and the title is kept whole.
  - Article without an image enclosure → still returned, with no image (the card shows a plain placeholder).
  - Covers AE3. Both fetches throw or return malformed XML → episode 1 fallback with an empty article list, and no error escapes.
  - Podcast feed fails, posts feed OK → episode 1 fallback plus the real article list.
  - Posts feed fails, podcast feed OK → real latest episode plus an empty article list.
  - Podcast feed responds 500 (or an HTML page) → treated as failure, episode 1 fallback.
  - Podcast feed is valid RSS with zero items → treated as failure, episode 1 fallback.
  - Covers AE1. Fixture with a newer second episode prepended → that episode becomes `latestEpisode`.
  - Featured episode slug present in `EPISODE_ARTICLES` → article URL attached, including when the feed link has a query string or trailing slash; absent → no article URL.
- **Verification:** All tests pass; the module has no imports from React or Next UI code.

### U3. Server page split and the "Nuevo episodio" strip

- **Goal:** Show the featured episode and article row under the hero, updating hourly.
- **Requirements:** R3, R4, R5, R7, R8, R9, R16
- **Dependencies:** U2
- **Files:** `src/app/page.tsx` (becomes the server wrapper), `src/components/HomePage.tsx` (new; current client page content moved here), `src/components/LatestFromSubstack.tsx` (new), `next.config.ts` (remote image hosts)
- **Approach:** Per KTD1 and KTD6. Layout follows Formato B (option B in `docs/plans/2026-12-18-podcast-launch-sketches.html`): label "Nuevo episodio" / "New episode", square cover left and text right on desktop, stacked on mobile; series and duration tag, title, one-line description; buttons Spotify (filled), Apple Podcasts, Substack, and "Leer el artículo" when present; then a "Lo último en Substack" / "Latest on Substack" row and a "Ver todo en Substack" / "See everything on Substack" link. Visual language reuses existing tokens: `#f8f6ee` and white backgrounds, `1.5px solid #1A1A1A` borders, 24px radii, pill buttons, Poppins. Article images use the oval mask from Paula's Substack. All external links open in a new tab with `rel="noopener noreferrer"`.
  - **Layout values:** section background `#f8f6ee` with the same vertical padding as the Series section; side-by-side at 768px and wider (cover about 40% of the block width), stacked below 768px. Desktop article row shows all 4 cards in one row.
  - **Button hierarchy:** three platform pills in fixed order: Spotify (filled dark), Apple Podcasts and Substack (outlined). "Leer el artículo" is a text link under the pills, not a fourth pill. Pills reuse the Society CTA hover style and show a visible focus ring.
  - **Content states:** episode title clamps to 3 lines, description to 2 lines, article titles to 2 lines, all with ellipsis. Missing episode cover → local `public/assets/episodes/cinco-siglos.webp`; missing description → line hidden; missing duration → tag shows only the series; missing article image → plain cream oval placeholder.
  - **Accessibility:** covers and article images use the episode or article title as alt text. The article row is a labelled, keyboard-scrollable region. External links carry visually hidden "(se abre en una pestaña nueva)" / "(opens in a new tab)" text.
- **Patterns to follow:** Series card markup and mobile snap carousel in the current `src/app/page.tsx`; pill CTA styling in the Society section; `useLanguage` for fixed copy.
- **Test scenarios:**
  - Covers AE1. Integration (manual, `npm run dev`): the strip shows "Cinco siglos" with cover, "Crónicas de habitar · 47 min", and all four buttons opening the right URLs.
  - Article row shows "El péndulo…" first and never shows "Cinco siglos".
  - Toggling ES/EN changes the fixed labels; Substack titles stay in Spanish.
  - Covers AE3. With the feed URL temporarily pointed at an invalid host, the page renders the episode 1 fallback and no article row.
  - Mobile width (390px): cover stacks above text, buttons wrap, article row swipes sideways.
  - A very long title in a fixture-driven render clamps with an ellipsis instead of pushing the layout.
  - Keyboard: Tab reaches every pill, the article link and the article row, each with a visible focus ring.
- **Verification:** `npm run build` succeeds and the home route is prerendered with a 1h revalidate rather than dynamic (confirm the exact build-output wording against `node_modules/next/dist/docs/`); the strip matches Formato B in both languages.

### U4. "Únete" button, chat invitation, and subscribe language fix

- **Goal:** Make joining visible from the top of every page and lead new subscribers to the chat.
- **Requirements:** R10, R11, R12, R13, R16
- **Dependencies:** U1
- **Files:** `src/components/Header.tsx`, `src/components/SubscribeModal.tsx`, `src/components/HomeSubscribe.tsx`
- **Approach:** Add a small dark pill "Únete" / "Join" in both headers. It must be a plain `<a href="#subscribe">`, like the Society CTA, not `next/link`: hash-only `Link` navigation uses `pushState`, which never fires the `hashchange` event `SubscribeModal` listens for. Desktop (1200px and wider): right-most item of the header, outside the centred nav grid, without moving the centred logo. From 768px to 1199px the nav grid is already full, so the pill is hidden there and the header stays exactly as today (Paula's decision, 2026-12-18); joining remains reachable from the subscribe box and the Society CTA. Mobile order: logo, Únete pill, ES|EN switch, menu button, with at least a 44px touch target; check at 360px and 390px that nothing overlaps. Success copy in both states: a confirmation sentence, one line saying the chat opens in Substack and may ask them to confirm their email, then the chat button (ES and EN). When the success state appears, focus moves to its heading. In the modal's success state, add a button "Entra al chat de la comunidad" / "Join the community chat" to the chat URL from `podcast-links`. Replace the `localStorage` read in `HomeSubscribe` with `useLanguage()`; add the same chat button to its thank-you state.
- **Patterns to follow:** Pill button styles from the Society CTA; hash-based opening already implemented in `SubscribeModal`.
- **Test scenarios:**
  - Covers AE4. Mobile width: tap "Únete" → modal opens; submit an email → success shows the chat button, which opens the Substack chat.
  - Desktop on `/about` and `/contact`: "Únete" opens the modal (it is mounted in the root layout).
  - Tapping "Únete" twice in a row opens the modal both times.
  - Covers R13. On the home page, switch ES → EN without reloading → the subscribe box title reads "Join Sfumato Society".
  - Society CTA still opens the same modal.
  - Chat button tested in a logged-out browser and on a phone: it reaches the Substack chat or its sign-in step, never an error.
- **Verification:** All scenarios pass manually; header layout on desktop keeps the logo centred.

### U5. Platform links in footer and contact

- **Goal:** Make Spotify and Apple Podcasts reachable from every page.
- **Requirements:** R14, R15
- **Dependencies:** U1
- **Files:** `src/components/Footer.tsx`, `src/app/contact/page.tsx`
- **Approach:** Footer adds "Spotify" and "Apple Podcasts" text links beside IG and Substack, all read from `podcast-links`. Contact adds two cards matching the existing Instagram and Substack cards. Check that the footer row still fits on mobile; allow it to wrap if not.
- **Patterns to follow:** Existing Instagram/Substack cards in `src/app/contact/page.tsx`.
- **Test scenarios:**
  - Footer on 390px width: all links visible and tappable, no horizontal overflow.
  - Contact cards open Spotify and Apple show pages in a new tab.
- **Verification:** Links resolve to the URLs listed in Sources.

---

## Verification Contract

| Gate | Command / action | Applies to |
|---|---|---|
| Unit tests | `npm test` (Vitest, added in U2) | U2 |
| Types | `npx tsc --noEmit` | all |
| Lint | `npm run lint` | all |
| Build | `npm run build` — home route must be ISR, not dynamic | U3 and final |
| Local review | `npm run dev`, check ES/EN at desktop and 390px width | all |
| Link audit | Every external URL in `src/lib/podcast-links.ts` matches Sources | U1, U5 |

---

## Definition of Done

- R1–R17 hold, and AE1–AE4 pass as described in U2–U4.
- All Verification Contract gates pass.
- Work is committed on `feat/podcast-launch`, one commit per unit, nothing pushed.
- Paula has reviewed the site locally and approved it, or her requested tweaks are applied. Pushing and deploying happen only after she says so.
