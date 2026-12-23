# Chef — installable mobile web app

This is a cross-platform Progressive Web App starter based on your Figma “Chef · Prototype” design. It is designed to run on Android and iPhone and can be added to the phone's home screen.

## What's working in this starter
- Responsive mobile interface with the Chef warm-cream / sage palette and recipe dashboard.
- Recipe discovery, recipe details, saved recipes and local cooking history.
- Step-by-step cooking mode with previous/next controls.
- Text-to-speech for cooking steps and a voice question screen.
- Browser speech recognition where supported (typically Chrome on Android).
- Basic cooking answers and ingredient conversions (illustrative, rule-based starter answers).
- Kitchen timer with spoken completion alert.
- Profile preferences, pantry checklist and shopping list.
- Offline caching of the app shell after the first successful visit.

## Important limitations
- This is a front-end app. It does not yet have cloud accounts, synced data, a production recipe database, AI-backed answers, or reliable automatic scraping from recipe/social websites.
- The import screen currently accepts pasted recipe text. URL-based extraction needs a backend/API because most recipe websites block browser-side scraping.
- Speech recognition support varies by browser and operating system. Text input remains available as a fallback.
- User data is stored locally in the browser on that device.

## Run locally
You need a static web server (service workers do not work from a `file://` URL).
- Python: `python -m http.server 8000`
- Then open `http://localhost:8000`

## Publish it so your phone can install it
The app must be served over HTTPS. Easiest options:
1. Create a GitHub repository and upload all files in this folder.
2. In GitHub, open **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. Wait for the public HTTPS Pages URL to appear.
5. Open that URL on your phone.

### Install on Android
Open the HTTPS URL in Chrome → tap the browser menu (⋮) → **Install app** or **Add to Home screen** → confirm.

### Install on iPhone
Open the HTTPS URL in Safari → tap **Share** → **Add to Home Screen** → turn on **Open as Web App** if shown → Add.

## Customise
- `styles.css` contains the visual theme and responsive layouts.
- `app.js` contains recipes, screens and interactions.
- `manifest.webmanifest` controls the app name, icon and launch behaviour.
- `sw.js` controls offline caching.

## Figma source
Design reference: https://www.figma.com/design/24LWGeszwfg79PDpBlBk3c/Untitled?node-id=0-1
