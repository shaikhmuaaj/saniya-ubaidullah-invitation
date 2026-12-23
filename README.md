# Islamic Luxury Wedding Invitation

A responsive, single-page wedding invitation built with HTML, CSS and vanilla JavaScript.

## Files

- `index.html` — page structure and invitation content
- `styles.css` — responsive styling and animations/layout
- `script.js` — names, event details, countdown, map, WhatsApp RSVP and music controls
- `assets/` — add your own photos and music here

## Personalise it

Open `script.js` and edit the `CONFIG` object at the top:

- Bride and groom names
- Family details
- Wedding date and display label
- Nikah and Walima dates, times and venues
- Venue name/address and map search
- WhatsApp number and RSVP message

Use an ISO date with timezone for `weddingDate`, for example:
`2027-02-14T19:00:00+05:30`

Replace the placeholder values before publishing.

## Add photographs and music

Put these files in the `assets` folder:

- `bride.jpg` — bride portrait
- `groom.jpg` — groom portrait
- `couple.jpg` — optional couple photo
- `music.mp3` — optional background audio

Use photos and music you have permission to share. Browsers generally require a visitor to tap Play before audio can start.

## Preview locally

Open `index.html` in a browser. For a local development server, from this folder run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish free with GitHub Pages

1. Create a new public GitHub repository, for example `wedding-invitation`.
2. Upload `index.html`, `styles.css`, `script.js`, `README.md` and the `assets` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and copy the website URL.

Check the published site on a phone before sharing. Keep private contact details out of the repository if you do not want them publicly visible.
