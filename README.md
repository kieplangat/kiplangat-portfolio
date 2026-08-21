# Kennedy Kiplangat Ronoh — Portfolio

A static portfolio site (plain HTML/CSS/JS — no build step required).

## Files
- `index.html` — all page content
- `styles.css` — design system & styles
- `script.js` — nav toggle, certification filter, scroll animations

## Run locally
Just open `index.html` in a browser, or serve it:
```bash
npx serve .
```

## Deploy to GitHub
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy to Vercel
1. Go to https://vercel.com/new
2. Import the GitHub repo you just pushed
3. Framework preset: **Other** (no build command needed — it's static)
4. Click **Deploy**

Your site will be live at `https://<project-name>.vercel.app` within about a minute.

## Notes on what was left out
For your privacy, this public-facing site does **not** include your national ID number,
ID card images, phone number, or business registration documents — those are sensitive
and don't need to be on a public portfolio. If you'd like your phone number added to the
Contact section, or want to swap the placeholder seal graphic for an actual headshot, just
say the word and I'll update it.

## Easy edits
- **Add a photo:** drop an image file into this folder and reference it in `index.html`
  (e.g. in the hero, replacing the `.seal-wrap` circle).
- **Update content:** all text lives directly in `index.html` — search for the relevant
  section (`id="about"`, `id="experience"`, etc.) and edit in place.
- **Change colors:** all colors are defined once at the top of `styles.css` under `:root`.
