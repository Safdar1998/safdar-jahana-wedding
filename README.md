# Safdar & Jahana — Wedding Invitation Website

A responsive, static wedding invitation website built with HTML, CSS and JavaScript. It is designed to be hosted free on GitHub Pages.

## Before publishing

Open `index.html` and `script.js` and verify:
- Nikah: 10:30 AM IST
- Celebration ends: 3:00 PM IST
- Venue: Ayzen Convention Centre, Eranhikal, Kerala, India
- Confirm exact map pin before sharing widely
- Family names and wording against the printed invitation
- Whether you want to add photos, RSVP, or music

The date is set to 20 December 2026. The countdown and Google Calendar link use 10:30 AM–3:00 PM India Standard Time.

## Publish with GitHub Pages

1. Create a new **public** GitHub repository, for example `safdar-jahana-wedding`.
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   `https://YOUR-USERNAME.github.io/safdar-jahana-wedding/`

## Notes
- No build step or framework is required.
- Google Fonts require an internet connection; the site still works with fallback fonts if unavailable.
- The Maps link currently searches for the venue name. Replace it with a precise Google Maps share link once verified.

The opening cover includes the custom couple caricature at `assets/safdar-jahana-caricature.png`. Upload the entire `assets` folder along with the HTML, CSS and JavaScript files.


## Social sharing preview
The opening webpage intentionally does not display the couple illustration. Instead, WhatsApp and other services can use the Open Graph preview card at:
`assets/wedding-preview.jpg`

Upload both image files in the `assets` folder:
- `safdar-jahana-caricature.png` (kept as a project asset; not displayed on the cover)
- `wedding-preview.jpg` (1200 × 630 link preview image)

The Open Graph metadata in `index.html` uses the GitHub Pages URL. If you later connect a custom domain, update `og:url`, `og:image`, `og:image:secure_url`, and `twitter:image` to use that domain.
