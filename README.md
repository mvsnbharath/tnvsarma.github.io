# T. N. V. Sarma — LIC Development Officer (Rajahmundry)

A clean, mobile-first static site published via **GitHub Pages** at
`https://tnvsarma.github.io/`.

> Built as a starting point. Iterate freely — copy, photos, colours, sections.

---

## 1. How to publish on GitHub Pages

This repo is named `tnvsarma.github.io`, so GitHub Pages will automatically
publish the contents of the **`main`** branch root at
`https://tnvsarma.github.io/`.

```powershell
git add .
git commit -m "Initial site"
git push origin main
```

Then in GitHub: **Settings → Pages → Build and deployment → Source = "Deploy from a branch", Branch = `main` / `(root)`**.

The site goes live within a minute or two.

---

## 2. Local preview

No build step required. Just open `index.html` in a browser, or:

```powershell
# from the repo root
python -m http.server 8080
# then visit http://localhost:8080
```

---

## 3. Things to personalise (search & replace)

Open `index.html` and replace these placeholders with real values:

| Placeholder            | Meaning                                     |
| ---------------------- | ------------------------------------------- |
| `{{YEARS}}`            | Years of experience (e.g. `30`)             |
| `{{POLICIES}}`         | Number of policies serviced (e.g. `1500`)   |
| `{{FAMILIES}}`         | Number of families served (e.g. `500`)      |
| `{{PHONE}}`            | Phone number, digits only (e.g. `9876543210`) |
| `{{EMAIL}}`            | Email address                               |
| `{{OFFICE_ADDRESS}}`   | Street / area / landmark of office          |
| `{{BRANCH_CODE}}`      | LIC branch name or code (e.g. `Rajahmundry I`) |

> Tip in VS Code: press **Ctrl+Shift+H** to open Find & Replace across files.

### Photo

Replace `assets/img/profile.svg` with a real photo (JPG/PNG) and update the
`<img src>` in `index.html` accordingly:

```html
<img src="assets/img/profile.jpg" alt="T. N. V. Sarma" />
```

A square ~800×800 portrait works best.

### Testimonials

Edit the three `<blockquote class="card quote">` blocks in `index.html` with
real client quotes (with permission).

### Contact form

The form posts to **[FormSubmit](https://formsubmit.co/)** — a free service
that emails submissions without needing a backend. The first time the form is
submitted to `{{EMAIL}}`, FormSubmit will send a confirmation email to that
address to activate it.

If you'd rather not use it, replace the `<form>` `action` with `mailto:` or any
other service (Formspree, Getform, etc.).

---

## 4. File structure

```
.
├── index.html              # Single-page site
├── 404.html                # Friendly not-found page
├── README.md               # You are here
└── assets/
    ├── css/styles.css
    ├── js/main.js
    └── img/
        ├── favicon.svg
        ├── profile.svg     # Replace with real photo
        └── about.svg       # Decorative illustration
```

---

## 5. Compliance / disclaimer

This is a **personal professional page**, not an official LIC of India website.
The footer already states this. Make sure any claims (claim-settlement ratio,
AUM, etc.) align with the latest LIC / IRDAI disclosures.

---

## 6. Roadmap ideas

- Add a real photograph and a short intro video
- Premium calculator widget (embed from licindia.in)
- Blog section with policy explainers in Telugu + English
- Google Business Profile + Map embed
- Multi-language toggle (English / తెలుగు)
- Schema.org `Person` / `LocalBusiness` JSON-LD for better SEO

Happy to iterate — just say the word.
