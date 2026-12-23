# Chef 2.0 — The Kitchen That Listens

A static, installable, mobile-first PWA. This upgrade reuses the original Chef app's built-in recipes, brand icons and green/cream Figma identity. No package install or build step is required.

## Try it separately before updating the published site
1. Extract this ZIP. Open the extracted folder (the one containing index.html).
2. Recommended: run a local web server. If Python is installed, open a terminal in this folder and run `python -m http.server 8000` (Windows can use `py -m http.server 8000`).
3. On the computer, visit http://localhost:8000. A file:// URL does not support all PWA features.
4. For a real phone test, create a **new temporary GitHub repository** (e.g. chef-v2-test) and upload the files in the extracted folder. In Settings > Pages select Deploy from a branch, main, /(root), Save. Open that temporary HTTPS site on the phone.
5. Android Chrome: use the menu > Install app / Add to Home screen. iPhone Safari: Share > Add to Home Screen. Allow microphone only when you want to use it.
6. When happy with the separate build, back up your original repository and upload the same files to it, replacing index.html, app.js, styles.css, sw.js and manifest; include the new recipes.js and engine.js and icons directory. Commit, then wait for GitHub Pages deployment. The existing URL will remain unchanged. Close and reopen the installed app once the service worker updates.

## Main flows
- Welcome, permissions explanation, local guest profile, cooking preferences.
- Search (submit from Home, live results within Discover); recipe detail; serving selector; ingredient readiness; missing ingredients to shopping.
- Chef Live: previous, next, repeat, voice and typed questions, persistent current recipe/step/servings, screen wake lock where supported.
- In cooking, enable hands-free listening explicitly. It stays active until stopped, you leave cooking/voice, the tab becomes hidden, or a speech-recognition error occurs. It is not a background wake-word engine. It suspends while speech plays.
- Smart Measure: ingredient-aware US-cup conversions, decimals and fractions. Averages are indicative, based on the brief plus common culinary reference values; verify against recipe and ingredient packaging. Serving scaling changes structured ingredient quantities, not temperatures, timings, or arbitrary quantities embedded in prose. Review those manually.
- Recipe import: paste structured text or social caption; confirm title, servings, ingredients and steps. URL import works only when the source permits browser CORS and exposes Recipe JSON-LD. Instagram links open a useful fallback. Screenshots can be previewed; automatic OCR is attempted only on browsers with TextDetector support, otherwise transcribe/paste text. Save on device, reopen in Saved and cook.
- Pantry: camera/file picker and preview, type/list ingredient names (speech transcription where available); confirm names manually and match recipes. Not automatic computer vision.
- Recipe Rescue: bounded local guidance and recipe context, not a connected AI model.
- Named timers: separate deadlines, pause/resume, ±1 minute, completion acknowledgement, visual persistent strip, distinct zone chimes when the audio context is allowed, speech and supported vibration. No claim of physical spatial audio, lock-screen alerts or guaranteed background alarms.
- Noisy kitchen mode: explicit manual switch, larger/high-contrast step text, reduced automatic speech, visual alerts, supported haptics. No automatic noise or wet-hand detection.
- Voice and accessibility settings: read instructions/amounts, repeat, speech rate/language, supplementary captions, contrast, reduced motion, vibration, wake lock. Core instructions remain visible for safety.
- Data remains on the current device (localStorage). No cloud account/authentication, remote AI, API keys, analytics or image upload. Existing v1 saved IDs, profile, activity and shopping items are migrated when present.

## Test record
Automated tests run in Node:
- `node test-engine.js`: conversion (including fractions), parsing, scaling and timer math.
- `node test-app.js`: DOM-stub integration of page rendering and state transitions, saved import, Q&A, shopping, pantry, timer pause/completion and persistence.
Both passed. JavaScript syntax checks passed. A full Chromium browser test was attempted but the executable was missing in the build workspace. Real browser/device and visual testing are NOT claimed as completed.

## Phone acceptance checklist
- [ ] Open and onboard, test landscape and portrait layout, navigate each tab.
- [ ] Search banana, type quickly, clear, search a nonexistent recipe.
- [ ] Open recipe, adjust servings, check ingredients, add missing to list.
- [ ] Start cooking, navigate steps, pause, close/reopen and resume.
- [ ] Ask "How many grams is 2 cups of flour?" — about 240 g.
- [ ] At banana-mashing step ask "What happens after I mash the bananas?" — instructs next step.
- [ ] Grant mic permission if desired; test "next step", "repeat", "set a 10 second timer"; confirm spoken response; deny permission and use typing.
- [ ] Switch noisy mode; check visual alerts and supported vibration.
- [ ] Import pasted recipe (title, Ingredients:, Steps:), confirm edited fields, save, reload Saved and start cooking.
- [ ] Try a blocked Instagram URL; use screenshot preview/manual fallback.
- [ ] Start two timers, pause/resume/adjust, acknowledge completion, reload.
- [ ] Test camera photo preview, confirm names, check recipe matches.
- [ ] Install on Android Chrome and iPhone Safari; test offline after initial successful load.
- [ ] Test accessibility: readable text, touch targets, reduced motion; screen remains awake where supported.
- [ ] Check audio/recognition/background behavior on devices; never rely on Chef alone for safety or unattended cooking.

## Suggested next iteration
Connect a secure backend for OCR and ingredient classification, structured recipe extraction and a recipe-grounded AI assistant; use verified conversion references and genuine authentication if cross-device sync is required. Test with several cooks in quiet and noisy conditions and record touch counts, recognition success and error recovery.
