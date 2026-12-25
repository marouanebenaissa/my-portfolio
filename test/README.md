# Marouane Benaissa — Personal Portfolio

A bold, modern, single-page portfolio for **Marouane Benaissa**, graphic designer & association secretary-general based in Marrakech-Safi, Morocco. Built with plain HTML, CSS and vanilla JavaScript — no build step, no frameworks, no external dependencies.

The content is based on the CV in this folder (`CV – Marouane Benaissa.pdf`, also copied to `assets/Marouane-Benaissa-CV.pdf` as the downloadable version).

---

## Run it

Everything is static. Either:

1. **Double-click `index.html`** — it works straight from the file system, or
2. Serve the folder locally (recommended for the clipboard feature, which needs a secure context):

```bash
# from the project folder
python -m http.server 8000
# then open http://localhost:8000
```

Any static host works too (Netlify, Vercel, GitHub Pages, Cloudflare Pages) — just upload the folder as-is.

---

## File structure

```
.
├── index.html                      # All markup: hero, work, about, services, journey, contact, dialogs, footer
├── styles.css                      # Design tokens, layout, artwork, responsive rules
├── script.js                       # Navigation, filters, dialogs, form, cursor, copy-email, clock
├── assets/
│   ├── fonts/                      # Self-hosted Archivo (variable) + Instrument Serif (regular/italic)
│   └── Marouane-Benaissa-CV.pdf    # CV used by every "Download CV" link
├── CV – Marouane Benaissa.pdf      # Original CV file
└── README.md
```

---

## What's on the page

| # | Section | Notes |
|---|---------|-------|
| — | Header / nav | Fixed, blurs on scroll, scroll-progress bar, full-screen mobile menu, active-section highlighting |
| — | Hero | Bold headline, live Marrakech clock, availability pill, animated counters, rotating text orbit |
| 01 | Selected work | 4 filterable project cards (Graphic design / Community / Copywriting) + case-study `<dialog>` modals |
| 02 | About | Bio, quick facts, poster visual, scrolling skills ticker |
| 03 | What I do | Four service cards + four-step process |
| 04 | Journey | Experience timeline and education / certifications / languages from the CV |
| 05 | Contact | Copy-email button, LinkedIn link, project brief form |
| — | Footer | Giant wordmark, nav, socials, back-to-top |

### About the project cards

The four "work" pieces are **illustrative CSS/SVG mockups** built in code, not photographs of real client deliverables:

- **Morocco88** — visuals for a music community (role from the CV)
- **AMYCC** — cultural association secretariat (role from the CV)
- **Copy Lab** — self-initiated copywriting practice (in training, per the CV)
- **Visual Explorations** — personal posters / type studies

Each case dialog says so explicitly. When you have real project images, replace the artwork (see below) and remove the mockup note in the matching `<dialog>` in `index.html`.

---

## Customization guide

### Text, email, links

All copy lives in `index.html`. The email address appears in three places:

- `data-email="…"` on `#copyEmail`
- the `mailto:` links in the contact section and footer
- the demo form success message in `script.js` (search for `mrmarouanebenaissa@gmail.com`)

Social links: search for `linkedin.com` in `index.html`.

### Colors, fonts, spacing

Design tokens are at the top of `styles.css` in `:root`:

```css
--bg: #f2efe6;        /* warm off-white */
--paper: #fbf9f3;
--ink: #0d0d0d;
--orange: #ff5a1f;
--lime: #d8ff3e;
--cobalt: #2b4cff;
--purple: #16112b;
```

Change a token and the whole site follows. Fonts are declared with `@font-face` at the very top of `styles.css` and loaded from `assets/fonts/` (Archivo variable + Instrument Serif italic/regular), so the site renders identically offline.

### Adding or editing a project

1. Copy one `<article class="project …">` block in `#workGrid` in `index.html`.
2. Set `data-category` to `design`, `community` or `copy` (the filter buttons match on these).
3. Update the filter counts (`<sup>04</sup>` etc.) in the `.filters` block.
4. Replace the artwork inside `.project__art`:
   - easiest: drop in `<img src="assets/my-project.jpg" alt="…" style="width:100%;height:100%;object-fit:cover" />`
   - or keep the CSS art concept and write new `.art--yourproject` rules in `styles.css`.
5. Add a matching `<dialog class="case-dialog" id="case-yourproject">` and set the button's `data-project="yourproject"`.

### Replacing the CV

Overwrite `assets/Marouane-Benaissa-CV.pdf` with your latest export. If you rename it, update the `href` on the "Download CV" links (`index.html`) — they all use the same path.

---

## Contact form (important)

The form is **front-end only**: it validates the name, email and message, shows inline errors, then displays a success message and resets. Nothing is sent anywhere and no message is stored.

To make it real, pick one option:

- **Formspree / Basin / Getform**: set `action="https://formspree.io/f/…" method="POST"` on `<form id="contactForm">`, remove `novalidate`, and delete the demo `submit` handler in `script.js` (or replace its `setTimeout` block with a `fetch` to the endpoint).
- **Netlify Forms**: add `netlify` and a `name="contact"` attribute to the form.
- **Your own API**: inside the `submit` handler in `script.js`, replace the `setTimeout` demo with a `fetch("/api/contact", { method: "POST", body: … })` call and show the success message on `res.ok`.

The small note under the submit button (`contact-form__note`) tells visitors the form is a demo and points them to your email — update or remove it once the form is wired up.

---

## Accessibility & performance notes

- Skip link, focus-visible outlines, labelled form fields with `aria-describedby` errors, `aria-expanded` menu button, focus-trapped native `<dialog>` modals, Escape closes dialogs and menu.
- Respects `prefers-reduced-motion` (disables reveals, ticker scrolling and the custom cursor).
- Reveal animations degrade gracefully without JavaScript (`html.js [data-reveal]` only hides content when JS is running).
- Fonts are self-hosted and preloaded; the only network requests are the LinkedIn link when clicked.
- Checked for horizontal overflow from 320 px to 1920 px.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Uses `:has()`-free CSS, native `<dialog>`, `IntersectionObserver`, `clamp()` and `backdrop-filter`; older browsers get a functional, unstyled-in-places fallback rather than a broken page.
