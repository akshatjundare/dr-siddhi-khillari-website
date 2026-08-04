# Dr. Siddhi Khillari — Gynaecology Clinic website

Three files, no build step required:

- `index.html` — page structure and content
- `styles.css` — all styling
- `script.js` — mobile menu, scroll reveal, testimonial carousel, contact form → WhatsApp

## Before you publish — please update these

Search the files for anything wrapped in a dashed orange outline in the browser (marked with the `tbd` class in the code), plus these specifically:

1. ~~**Clinic address**~~ — done: the contact section now shows Kisan Nagar, Road Number 16, Thane West, Thane, Maharashtra, 400604. All "Wakad, Pune" mentions (title, meta description, hero, footer) were updated to Thane to match.
2. **Email address** — currently a placeholder (`info@drsiddhikhillari.com`). Replace with a real inbox you check.
3. **Stats** — "8+ years", "1,000+ patients", "95% satisfaction" in the hero are sample numbers. Replace with real figures.
4. **Testimonials** — the four patient quotes are sample copy for demonstration only. Replace with real, consented patient reviews before launch — publishing fabricated testimonials as real ones isn't something to ship.
5. **Blog posts** — the six blog cards link back to the contact section as placeholders. If you want real articles, either write full posts and link to them, or remove the section.
6. ~~**Doctor photo**~~ — done: the About section now shows `doctor-photo.jpg` instead of the "SK" monogram.

## What's already working

- **Book Appointment** (nav + hero) opens WhatsApp directly with a pre-filled message to **+91 88283 92347**
- **Contact form** validates on the client, then opens WhatsApp with the form details pre-filled in the message — no backend needed for a basic version
- Mobile menu, testimonial carousel, and FAQ accordion are all fully keyboard-accessible

## Publishing it

Easiest options, roughly in order of simplicity:

### Netlify (drag and drop)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag this whole folder in
3. You'll get a live URL immediately; add a custom domain from Site settings → Domain management if you have one

### Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import this folder (or push it to a GitHub repo first and import the repo)
3. Deploy — no build settings needed, it's static HTML

### GitHub Pages
1. Push this folder to a GitHub repository
2. Go to Settings → Pages → set source to the `main` branch, root folder
3. Your site will be live at `https://<username>.github.io/<repo-name>/`

### Your own hosting / cPanel
Upload `index.html`, `styles.css`, and `script.js` to your `public_html` (or equivalent) folder via FTP or the file manager. No server-side setup required.

## Making the contact form send real emails (optional)

Right now, submitting the form opens WhatsApp — no email is sent. If you'd also like form submissions emailed to you:
- **Netlify Forms**: add `data-netlify="true"` to the `<form>` tag and deploy on Netlify — it handles the rest automatically
- **Formspree**: change the form's `action` to your Formspree endpoint and add `method="POST"`
