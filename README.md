# A Través Del Paisaje — España

Static site for [spain.jcmsite.com](https://spain.jcmsite.com).

## Newsletter

The form posts via [FormSubmit](https://formsubmit.co) to `spain@jcmsite.com` (which forwards to `atravesdelpaisaje@gmail.com`). The first submission triggers a one-time activation email to that address; the recipient must click the confirmation link before later sign-ups are delivered.

## Audio

There is no approved Spain track yet. The waveform player is on the page; drop an mp3 in `assets/audio/` and set `AUDIO_SRC` in `site.js` to its path (for example `'assets/audio/mi-tema.mp3'`). Until then, pressing play shows a gentle "Próximamente" state. No autoplay.

## Español (`/espanol/`)

A static, data-driven study diary (JC learning Spanish from Spain). **Never edit the generated HTML**; edit the JSON and rebuild:

```
python3 tools/build_espanol.py     # python 3, standard library only
```

It writes `espanol/index.html`, `espanol/<entry>/index.html`, `espanol/espanol.css` (from `tools/espanol/espanol.src.css`, `u` units become rem) and `espanol/espanol.js`. Commit the result and push; GitHub Pages serves it. The page reads the shared SVG sprite from the home `index.html`, so rebuild it after editing that sprite.

```
data/espanol/entries/YYYY-MM-DD-slug.json   one file per published diary entry
data/espanol/drafts/                        lessons from Lorena's daily plans that JC has NOT confirmed (never built)
data/espanol/study_guides.json              weekly study guides (PDF links)
data/espanol/ebooks.json                    free / paid ebook ideas
data/espanol/roadmap.json                   monthly units, goals + later phases
data/espanol/site.json                      featured YouTube video (optional)
tools/build_espanol.py, tools/espanol/      generator + stylesheet source
espanol/img/                                notebook art + real photos
```

**Add an entry.** Copy any file in `data/espanol/entries/`, rename it `YYYY-MM-DD-slug.json`, edit it, rebuild. Fields: `date` (YYYY-MM-DD), `title`, `category`, `unit` (shown on the list card), `intro`, `expressions` (up to 5 × `{es, gloss}`; write the gloss in Spanish), `notes` (JC's own note; `null` shows "Notas de JC en breve."), `photo` (path or URL for the polaroid; `null` = the default Seville street photo), `photo_alt`, `thumb` (optional, for "Entradas Recientes"), `youtube_id`, `video_title`, optional `read_min` (otherwise computed from the text). The newest date is the notebook on `/espanol/`; the newest three feed "Entradas Recientes" (fewer than three shows a "Próximas entradas" note). The notebook has fixed room: intro ≤ ~190 characters (3 lines), term ≤ 22 and gloss ≤ 32 characters, notes ≤ ~120. The build fails above 5 expressions and warns on the rest.

**Publish a draft.** Only lessons JC confirms he really studied get published. Move the file from `data/espanol/drafts/` to `data/espanol/entries/`, delete `"draft": true` and `"status"`, and fill in `intro` and `expressions` (the build refuses entries without them). Files with `"draft": true` are skipped even inside `entries/`.

**Add a video.** Put the 11-character YouTube ID in an entry's `youtube_id` (that entry page shows it), or in `site.json` → `featured_youtube_id` (shown on entries without their own). It loads `youtube-nocookie.com` only after a click. With no ID the slot shows a "Vídeo en breve" placeholder.

**Add or publish a study guide.** Edit `study_guides.json` (the first 4 by `order` appear in the sidebar). Every `link` is `"#"` (shows "Descarga próximamente") until a **public** PDF URL exists. The source PDFs live in JC's private Drive and must not be linked as they are.

**Add an ebook.** Edit `ebooks.json`: `kind` `free` (Gratis), `paid` (De pago) or `either` (Gratis o de pago); `price` (`null` = "Precio por definir" on paid titles; otherwise a string like `"9,90"`, shown in €), `cover` (image path or `null`), `link` (`"#"` = "Próximamente"). The current five are ideas only; no price has been set.

**Roadmap.** `roadmap.json` lists Fase 1 (Unidad 1–11), the learning goals (`goals`) and the later phases. Unit state is `past`, `current` or `next`.

`/espanol/` is `noindex,nofollow` and is not in `sitemap.xml` while the content is under review. To open it up, remove the robots meta line in `head()` of `build_espanol.py` and add the URL to the sitemap.

**Art and photo sources.** The notebook, ribbon, tags, Sagrada Familia sketch and the header composition (JC, logo, title, brush strokes, tile pillar, olive branch) come from the approved mockup. The header backdrop (Alhambra, mountains and sunset sky), the default polaroid (Seville street with the Giralda), the "Vídeo en breve" poster (Plaza de España) and the entry thumbnails are cropped from that same mockup, including its generated scenery, as on the home page.
