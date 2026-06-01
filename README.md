# T. N. V. Sarma — LIC Development Officer (Rajahmundry)

A premium, one-page, fully responsive personal branding site for an LIC Development Officer.
Built with plain **HTML + CSS + vanilla JavaScript** — no build step, no framework.
Published via **GitHub Pages** at `https://tnvsarma.github.io/`.

> Design: White + Royal Blue + Gold · Glassmorphism · Editorial typography.

---

## Sections

1. **Hero** with photo card, trust badges, glass nav and CTAs
2. **Why Choose Me** — 6 premium feature cards
3. **Fast Servicing** — 8-step glass timeline
4. **Premium Calculator** — interactive estimator (with WhatsApp share)
5. **LIC Plans** — 6 plan cards (Term, Child, Retirement, Savings, Wealth, Pension)
6. **Success Counters** — animated counters
7. **Testimonial Slider** — auto-rotating, swipeable
8. **FAQ Accordion**
9. **Contact Form** — opens WhatsApp prefilled with the visitor's details + Google Map
10. **Social Strip + Footer**

Plus: animated preloader, sticky glass navbar, mobile menu, scroll reveal,
floating WhatsApp & back-to-top buttons, a local FAQ chatbot, and a session-aware lead-capture popup.

---

## Professional improvement priorities

### P0 — Launch blockers

- Replace all placeholders: `{{PHONE}}`, `{{EMAIL}}`, `{{YEARS}}`, `{{POLICIES}}`, `{{FAMILIES}}`, `{{BRANCH_CODE}}`, and `{{OFFICE_ADDRESS}}`.
- Use the same phone number in `index.html` and the `PHONE` constant in `assets/js/main.js`.
- Replace the placeholder profile SVG with a real professional portrait.
- Keep the footer/contact disclaimer visible: this is a personal professional page, not an official LIC website.
- Test mobile and desktop flows: navigation, calculator, contact form, WhatsApp links, floating buttons, lead popup, and chatbot.

### P1 — Trust and conversion polish

- Replace sample testimonials with real client-approved quotes.
- Replace social `#` links with real social profile URLs, or remove unavailable icons.
- Replace the generic Google Map search with the exact office pin from Google Maps.
- Add license/registration details if available, without implying this is an official LIC website.
- Expand the local chatbot knowledge base as real customer questions come in.

### P2 — Later enhancements

- Add Telugu/English language support.
- Add a short intro video or richer service explainer content.
- Improve the indicative calculator or link to an official LIC calculator.
- Add privacy-friendly analytics only if the owner wants usage tracking.
- Connect lead capture to Google Sheets through Apps Script if WhatsApp-only capture becomes hard to manage.

---

## How to publish on GitHub Pages

This repo is named `tnvsarma.github.io`, so GitHub Pages publishes the contents
of the **`main`** branch root automatically at `https://tnvsarma.github.io/`.

```powershell
git add .
git commit -m "Premium one-page LIC site"
git push origin main
```

Then in GitHub: **Settings → Pages → Source = "Deploy from a branch", Branch = `main` / `(root)`**.
The site goes live within a minute or two.

---

## Local preview

No build step required.

```powershell
# from the repo root
python -m http.server 8080
# then visit http://localhost:8080
```

---

## Personalised Details

The site has been personalised with these details:

| Field                  | Value                |
| ---------------------- | -------------------- |
| Phone                  | `+91 9849669254`     |
| Email                  | `tnvsarma@gmail.com` |
| Years of experience    | `30`                 |
| Policies served        | `10000+`             |
| Families guided        | `10000+`             |
| Branch                 | `Rajahmundry`        |
| Office                 | `LIC Branch Office`  |

> Make sure the same phone value is used in `index.html` AND
> `assets/js/main.js` (the `PHONE` constant near the top).

### Photo

The hero card now uses the real portrait at `assets/img/Image.jpg`:

```html
<img src="assets/img/Image.jpg" alt="Portrait of T. N. V. Sarma" />
```

A square or 4:5 portrait around 1000×1250 looks best.

### Map

The Google Map iframe uses a generic search query (`LIC Branch Office Rajahmundry`).
For an exact pin, replace the `src` URL with one from
[Google Maps → Share → Embed a map](https://maps.google.com/).

### Social links

The Facebook / Instagram / YouTube / LinkedIn icons in the Social section
currently link to `#`. Replace them with real profile URLs.

### Testimonials

Edit the 4 `<article class="slide">` blocks inside the slider with real quotes
(with the client's permission).

---

## How the contact form works

The form does **not** require a backend. On submit, JavaScript opens
WhatsApp (`wa.me/919849669254`) in a new tab with the visitor's details
prefilled in the message — so you receive every lead instantly on WhatsApp.

If you'd rather receive emails too, you can switch the form to
[FormSubmit](https://formsubmit.co/) — just set the `<form>` `action` to
`https://formsubmit.co/tnvsarma@gmail.com` and remove the `onsubmit` handler.

---

## Local chatbot

The chatbot is a free, client-side knowledge-base assistant. It does **not** call
OpenAI, ChatGPT, or any paid API. It loads local answers from
`assets/data/faq-kb.json` and matches visitor questions in `assets/js/chatbot-lite.js`.

To update answers, edit the entries in `assets/data/faq-kb.json`:

- `title` is shown at the top of the bot answer.
- `keywords` help the bot match visitor questions.
- `answer` is the response shown to visitors.
- `actionLabel` and `actionHref` add an optional follow-up button.

Use `"actionHref": "whatsapp"` when the next step should be WhatsApp handoff.

---

## File structure

```
.
├── index.html              # Single-page site (10 sections + extras)
├── 404.html
├── README.md
├── robots.txt
├── sitemap.xml
└── assets/
    ├── data/faq-kb.json    # Local chatbot knowledge base
    ├── css/styles.css      # Royal blue + gold glassmorphism theme
    ├── js/main.js          # Core site interactions
    ├── js/chatbot-lite.js  # Free local chatbot, no external API
    └── img/
        ├── favicon.svg
        ├── Image.jpg       # Real portrait used in the hero card
        └── profile.svg     # Original placeholder portrait
```

---

## Compliance

This is a **personal professional page**, not an official LIC of India website
— the footer already says so. Make sure any statistics (claim-settlement ratio,
AUM, etc.) align with the latest LIC / IRDAI disclosures.

---

## Roadmap ideas

- Add a real photograph and a short intro video
- Embed the official LIC premium calculator instead of the indicative one
- Blog section with policy explainers in **Telugu + English**
- Google Business Profile + verified Map pin
- Multi-language toggle (English / తెలుగు)
- Lead capture connected to Google Sheets via Apps Script

Happy to iterate further — just say the word.
