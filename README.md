# Princyville

Run Node 24 with npm. Install with `npm ci`, start with `npm run dev` and open the local address printed by Vite.

## Editing the portfolio

Edit data.ts. Use a GitHub username, full LinkedIn URL and plain email address. For downloads, put only a separately approved, redacted PDF at public/resume.pdf and set profile.resume to /resume.pdf. GitHub profile and repository search links need no API tokens.

Each project supports summary, repo and demo URLs, study (plain text), and screenshot. Place real captures in public/projects and use paths such as /projects/repolens.webp. Blank screenshots display a small illustrated icon. Empty links are hidden. Skills are grouped by subject. Journey entries contain a date, title and note. Each garden entry has a topic, question, explanation and section anchor. Keep unpublished drafts and private documents outside the app and public directory.

## Design

The inline SVGs in art.tsx and main.tsx use flat fills and rounded strokes. style.css controls colors, typography, responsive positioning and reduced motion. The optional map and recruiter overview expand in the page. Escape closes either panel. The previous raster artwork is archived in legacy-art outside the production assets. assets.mjs is an obsolete utility for the previous design.

## Verification and deployment

Run `npm run build` for type checking and the production bundle, then `npm test` with Google Chrome installed. Playwright starts a temporary Vite preview, checks interactions at four sizes and saves screenshots under shots/. Use `npm run preview` for manual review.

For Vercel use the Vite preset with build command npm run build and output directory dist. Connect princyy.cv in Domains and use the DNS records supplied by Vercel. No server or secrets are required.

## Workshop imagery

The WebP files in public/projects are local copies for this portfolio. DreamChase and StaySmart show Chrome captures of the landing pages rendered from their respective public repositories. The ExplainCrop AI image comes from results/gradcam.png and Food Predictor uses the prediction grid embedded in FoodPredictor.ipynb. These images document those specific views. The interactive lab uses a separate illustrative SVG and does not run a model.

Edit the screenshot and caption fields in data.ts together. The full-size image opens in a new tab. Section artwork is in story.tsx and art.tsx, with the chapter layout in chapters.css.

## Motion and interaction

ScrollTrigger sequences are scoped to the existing main element in motion.tsx. ScrollReveal, ParallaxLayer and AnimatedTimeline own scroll effects. Framer Motion Mini animates the click heart. Ambient SVG motion and hover states live in motion.css and meadow.css. The pointer uses two native SVG cursors plus a fixed, non-interactive effect layer in cursor.tsx.

The site follows the device reduced-motion preference, including changes during a session. The decorative pointer is limited to fine, hover-capable devices without coarse input. The progress plant appears at 1120px and wider. For the complete browser suite, build first and run npm test. Set TOUCH_ONLY=1 to run the dedicated touch and layout test alone.

## Storytelling interactions

Run `node story-test.mjs` with the dev server running at http://localhost:5173/ or set SITE_URL for another local preview. Individual checks can be selected by name, for example `node story-test.mjs quick progress`. The script uses isolated Chrome contexts.

Momo travels between the existing illustration positions via ScrollTrigger. The five optional collectibles save only their IDs under `princyville.stickers.v1` in localStorage. When browser storage is blocked, collection lasts for the current visit. The small paw counter opens the album. Both the album and Recruiter Quick View support Escape, Tab and Shift+Tab.


## Floating village map and polish checks

Open the map from the hero or the header map button. The flower marks the current stop. Tab, Shift+Tab, and the arrow keys move between destinations. Enter follows a link, and Escape returns to the trigger. The fountain still accepts wishes. In night mode, the two star trails can be toggled with a click, tap, Enter or Space.

Run `npm run build`, then `npm test` and `node polish-test.mjs`. The polish script starts a production preview and uses local Chrome. It records screenshots in shots/, checks navigation at 1440, 820, 390 and 320 pixels, and runs all eight map destinations at desktop and narrow mobile sizes. The contrast check samples computed foreground and background colours at rest. It does not replace a manual accessibility audit. Frame counts are headless Chrome samples, not device benchmarks.

