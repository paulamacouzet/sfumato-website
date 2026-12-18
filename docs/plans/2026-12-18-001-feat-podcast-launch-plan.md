---
title: Lanzamiento del podcast en la web - Plan
type: feat
date: 2026-12-18
topic: podcast-launch
artifact_contract: ce-unified-plan/v1
artifact_readiness: requirements-only
product_contract_source: ce-brainstorm
execution: code
---

# Lanzamiento del podcast en la web - Plan

## Goal Capsule

- **Objetivo:** Que la web de Sfumato diga que el podcast ya salió, muestre lo último publicado en Substack sin trabajo manual y haga evidente cómo unirse a la comunidad.
- **Autoridad de producto:** Paula Macouzet. El diseño actual se conserva; cualquier cambio de diseño fuera de este documento se le propone antes.
- **Bloqueos abiertos:** Ninguno.

---

## Product Contract

### Summary

Quitamos el "Octubre 2026" del hero y agregamos, justo debajo, una franja que se actualiza sola desde Substack: el último episodio en grande con botones para escucharlo y una fila de artículos recientes. Un botón "Únete" siempre visible arriba lleva a la suscripción, y al suscribirse se invita a entrar al chat de la comunidad en Substack.

### Problem Frame

El primer episodio de Sfumato Podcast («Cinco siglos · Crónicas de habitar») salió el 16 de diciembre de 2026, pero la web todavía anuncia el lanzamiento para "Octubre 2026" y no tiene ningún enlace a Spotify ni a Apple Podcasts. Unirse a la comunidad está repartido en tres lugares (caja de correo, botón al final de The Society, enlace del menú) y ninguno se ve desde arriba de la página. Hoy casi nadie visita la web; Paula quiere tenerla lista para empezar a mandar gente desde Instagram y sus episodios.

### Key Decisions

- **Substack es la casa; la web es la vitrina.** La web muestra lo más reciente y manda a Substack para ver todo. No hay archivo propio de episodios en la web, para que Paula nunca tenga que actualizarla a mano.
- **Contenido automático desde Substack.** La franja lee los feeds públicos de Substack (podcast y publicaciones) y se refresca más o menos cada hora. Paula preguntó por cada semana; se eligió cada hora porque el costo es prácticamente el mismo y un episodio nuevo aparece el mismo día.
- **Diseño casi intacto.** El hero conserva su animación (logo → párrafo 1 → párrafo 2); solo desaparece el paso final de la fecha. Series, Valores y The Society no se mueven.
- **Formato B (elegido en bocetos):** episodio más reciente destacado arriba y artículos recientes en una fila más discreta abajo.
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

### Outstanding Questions

**Deferred to Planning**

- Cómo saber qué artículo es el "artículo del episodio" en episodios futuros. Para el episodio 1 se conoce el enlace; para los siguientes, planning decide si se detecta solo o si el botón "Leer el artículo" se omite.
- Cuántos artículos muestra la fila (3 o 4) y cómo se ve en celular (desplazamiento lateral, como las Series).
- Si la portada sale del feed o de una copia guardada en el sitio (la de 1400×1400 sirve de respaldo).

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
