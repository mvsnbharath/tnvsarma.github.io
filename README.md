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
floating WhatsApp & back-to-top buttons, and a session-aware lead-capture popup.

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

## Personalise — replace these placeholders

Open **all files** and search-and-replace these tokens (in VS Code: **Ctrl+Shift+H**):

| Placeholder            | Meaning                                           | Example          |
| ---------------------- | ------------------------------------------------- | ---------------- |
| `{{PHONE}}`            | Mobile number (digits only, no +91)               | `9876543210`     |
| `{{EMAIL}}`            | Email address                                     | `tnv@example.com` |
| `{{YEARS}}`            | Years of experience                               | `30`             |
| `{{POLICIES}}`         | Number of policies served                         | `1500`           |
| `{{FAMILIES}}`         | Number of families guided                         | `500`            |
| `{{BRANCH_CODE}}`      | LIC branch name / code                            | `Rajahmundry I`  |
| `{{OFFICE_ADDRESS}}`   | Street / area / landmark of office                | `Main Road, T. Nagar` |
| `{{START_YEAR}}`       | Year career started (only in older drafts)        | `1995`           |

> Make sure the same `{{PHONE}}` value is used in `index.html` AND
> `assets/js/main.js` (the `PHONE` constant near the top).

### Photo

Replace `assets/img/profile.svg` with a real portrait (JPG/PNG) and update the
`<img src>` in the hero card of `index.html`:

```html
<img src="assets/img/profile.jpg" alt="T. N. V. Sarma" />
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
WhatsApp (`wa.me/91{{PHONE}}`) in a new tab with the visitor's details
prefilled in the message — so you receive every lead instantly on WhatsApp.

If you'd rather receive emails too, you can switch the form to
[FormSubmit](https://formsubmit.co/) — just set the `<form>` `action` to
`https://formsubmit.co/{{EMAIL}}` and remove the `onsubmit` handler.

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
    ├── css/styles.css      # Royal blue + gold glassmorphism theme
    ├── js/main.js          # All interactions
    └── img/
        ├── favicon.svg
        └── profile.svg     # Replace with a real photo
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
