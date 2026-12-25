# Style Guide: Khanh Nguyen portfolio

This file is the source of truth for how the site looks and reads. Check it before adding or changing anything.

## 1. Writing rules

- **Never use the em dash (U+2014), the en dash (U+2013), or their HTML entities** in visible copy, metadata, alt text, captions or JSON-LD. Use a comma, a period, a colon or the word "to" instead.
- Date ranges are written "Mon YYYY to Mon YYYY" (for example, "Sep 2026 to present").
- Natural American English, first person ("I"), plain words. Say what I did and what I measured.
- Avoid generic phrases such as "passionate about", "cutting-edge", "leveraging", "dive into", "journey".
- No emojis in visible copy.
- Spell out the number or give the unit: "470 Hz", "37.4%", "R² from 0.9967 to 0.9977".

## 2. Content accuracy

- Every fact, number and name must come from Khanh's own files (reports, posters, LinkedIn, certificates). Nothing is invented.
- No testimonials, no awards or titles that are not documented, no employer claims beyond his LinkedIn.
- Label each project as one of: **Solo**, **Team project**, **Research**, **Internship**, **Ongoing**. Do not claim a team result as solo work.
- Use "our team" where his exact role is not documented. Name teammates only where his files name them.
- Unconfirmed values are written as approximate ("about 0.193 N").
- Third-party material is credited (the Wahid and Horn 2021 schematic carries its DOI).
- Not published on purpose on the page itself: phone number, photo locations that he has not named. (The downloadable resume is Khanh's own file and includes his phone number.)
- Newest first everywhere: project grid, experience, gallery order inside a project follows the story of that project.

## 3. Design tokens (defined on `:root` in `css/styles.css`)

| Group | Tokens |
|---|---|
| Color | `--bg #121614`, `--bg-deep #0b0e0c`, `--surface #1a201c`, `--text #f2f5f3`, `--text-muted #a3ada7`, `--accent #4ade80` (leaf green), `--accent-deep #16a34a`, `--rasp #f0507a` (raspberry), `--rasp-strong #d6336c`, `--line`, `--tab-from`/`--tab-to` (deep greens), `--paper`, `--ink`, `--ink-muted`, `--ok`, `--err` |
| Type | `--font-display` (Poppins), `--font-mono` (Roboto Mono), `--fs-display`, `--fs-h2`, `--fs-h3`, `--fs-body 1rem`, `--fs-mono`, `--fs-small` |
| Space (8-pt) | `--s1` to `--s9`, `--section-y`, `--gutter`, `--container` |
| Shape and motion | `--radius 10px`, `--ease`, `--dur-fast 0.2s`, `--dur 0.4s`, `--dur-slow 0.8s` |

Rules: use a token before writing a raw value. Add a token only when a value is used three or more times.

**Palette logic.** Green is the main color because the work is environmental: links, labels, focus rings, dates, active states. Raspberry is its near-complement and the only warm color: primary buttons, the hero sun, cursor marks, small accents. Keep raspberry rare so it stays the thing the eye goes to. Buttons use `--rasp-strong` with white text (4.6:1); raspberry text uses `--rasp` on dark (5.3:1). Never put green and raspberry text side by side as the only difference between two states, since red-green color blindness is common.

## 4. Typography hierarchy

1. Display (hero name): Poppins 700, uppercase.
2. Section heading (h2): Poppins 700, `--fs-h2`.
3. Card and dialog titles (h3): Poppins 600, `--fs-h3`.
4. Body: Poppins 400, `--fs-body`, line-height about 1.6.
5. Meta, labels, nav, captions: Roboto Mono, `--fs-mono` or `--fs-small`.

One h1 per page. Headings never skip a level.

## 5. Components

- **Nav**: `// label` links, numbered, `aria-current` for the active section. A "Resume" download button sits on the right at every width. Links collapse into the menu below 1180 px.
- **My Work header**: heading and one paragraph, then the project grid. No featured block (it repeated the grid).
- **Focus card**: icon, mono-highlighted title, short paragraph.
- **Project grid**: newest first (by end date, ongoing work first). Desktop layout is one wide card, four small cards, one wide card. Wide cards put the image left and text right. Filtered views fall back to a plain three-column grid.
- **Gallery dialog**: left column is the image, a one-line caption, thumbnails and a one- or two-sentence description under them. Right column is the meta line, the title and exactly three facts: Role, Tools, Result. Same shape for every project; team names go in the description.
- **Project card**: cover image, meta line (type, dates), title, two or three sentences, "Open gallery" stretched button. The whole card opens the dialog. Covers are cropped so the subject sits near the center; make a separate `-cover.jpg` crop when `object-position` is not enough.
- **Gallery dialog**: `role="dialog"`, `aria-modal`, focus trap, Esc to close, arrow keys and swipe to navigate, thumbnails, caption, facts list. Focus returns to the opener.
- **Accordion** (experience): button with `aria-expanded`, panel toggled with the `hidden` state.
- **Contact**: copy on the left (eyebrow, heading, internship line, portrait, email with a Copy button, LinkedIn, GitHub, Handshake), form on the right. The resume lives only in the nav.
- **Contact form**: posts Name, Email and Message to the Google Apps Script web app (`SCRIPT_URL` in `js/script.js`). The script appends Timestamp, Name, Email, Message to Sheet1 and returns `{"status":"success"}`.
- **Send button**: the only animated button on the site. Adapted from "The send button" by Animorio (https://animorio.com), used under its license for one's own site; keep the credit comments in CSS and JS. Runs on GSAP 3.12.5 (`js/vendor/gsap.min.js`, GSAP Standard License). Pill to spinning ring while sending, green tick on success, red cross and a shake on failure, then back to a pill ("Send message" or "Try again"). Without GSAP it falls back to plain text states.

New components reuse these tokens and the same focus ring.

## 6. Motion

- **Hero**: Khanh's own plank-bridge photo (`hero-stream.jpg`), cropped to the stream, under a dark gradient so the white name reads clearly. It drifts a few pixels with the pointer and settles in on load; both stop under reduced motion. No 3D shapes.
- Keep: hero photo drift, typed subtitle, scroll reveals, custom cursor on fine pointers, phone tilt.
- All motion is off or reduced under `prefers-reduced-motion: reduce`. Content must be fully readable without JavaScript animation (the subtitle text is in the HTML).
- Animate `transform` and `opacity` only. Pause the hero drift when the hero is offscreen.

## 7. Accessibility (target WCAG 2.2 AA)

- Text contrast at least 4.5:1 (checked: muted text 7.9 on bg, green 10.5 on bg, raspberry 5.3 on bg, white on `--rasp-strong` 4.6).
- Visible focus on every interactive element, skip link first in the tab order.
- Every image has useful alt text, decorative ones use `alt=""`.
- Touch targets at least 44 px on small screens.
- No horizontal scroll from 320 px up.
- Dark theme only (`color-scheme: dark`). A light theme is out of scope.

## 8. Images

- Real photos and figures only. Edge to edge covers use `object-fit: cover`.
- Keep each file under about 400 KB where possible. `loading="lazy"` below the fold.
- Captions describe what is visible. They do not name a place unless Khanh has.

## 9. Checks before shipping

1. Scan `index.html`, `css/`, `js/` for U+2014 and U+2013.
2. `node --check js/script.js`.
3. Render at 1440, 820 and 390 px. No overflow, no console errors.
4. Open and close a gallery with the keyboard.
5. Reread every changed sentence against sections 1 and 2.


## 10. Focus cards

Three cards, same shape: icon in the card's color, a two-line heading whose first word carries a color stripe through its lower half (green, teal, lime), then one short sentence. No decorative code text anywhere on the page.

## 11. Emphasis and interaction rules

- Reading order a recruiter should get in five seconds: name, one-line role, then the Resume button. (The availability line lives in Contact; Khanh chose a clean hero without a pill.) Nothing else on the first screen competes with these.
- Green carries navigation and state (active nav item, links, labels). Raspberry is for fills on action: the Send button, the email on hover, gallery controls on hover. Text links use a green underline that grows from the left on hover; nothing has an underline at rest.
- Contact block: the name is the largest line, then the school, then the email (smaller, mono, no underline, raspberry fill on hover), then the profile chips.
- Floating controls stay quiet: the back-to-top button is a small dark circle that only turns green on hover.
- Hover timing: color 0.2s, movement 0.4s. Scroll reveals run once, then the element's own hover timing takes over (the script removes the reveal class).
- Reduced motion: no movement or animation, but color and border changes still fade quickly so hovers feel finished.

## 12. Focus box, scroll cue and smooth scrolling

- Focus section follows tamalsen.dev's layout: one framed box split into three columns by 2px dividers. Each column has an icon left of a two-line heading, a color stripe under the first line in three greens (leaf #4ade80, sea green #2dd4bf, lime #a3e635), then mono body text with a thin left rule. No code-tag decoration. On hover the column tints and the icon and heading glow in its color; nothing rotates or moves. The stripes draw in once when the box scrolls into view.
- Scroll cue under the hero (no label): a 5.2s SVG loop. The outline draws itself behind a green tip, an arrow drops in and bobs, slides out through the bottom, the outline erases, a short pause, repeat. Glows on hover. Under reduced motion it shows still, outline and arrow visible.
- Smooth scrolling uses Lenis 1.1.13 (`js/vendor/lenis.min.js`, MIT). Wheel and trackpad scrolling glide, and every in-page link eases to its section with a 64px offset for the nav. It stops while the gallery or mobile menu is open, and it is off under reduced motion, where links jump directly.
- Contact block: name (largest), school, then the email on its own line in bold mono (smaller than the name, no underline at rest, raspberry fill on hover), then text links with a green underline that grows on hover.

## 13. Scroll motion (from the tamalsen.dev walkthrough)

Runs on GSAP 3.12.5 + ScrollTrigger (`js/vendor/`, GSAP Standard License), sharing one clock with Lenis. Off under reduced motion, where everything is simply visible.

- Hero: the name, subtitle, links and scroll cue rise and fade as you scroll away, while the photo moves slower behind them (layered depth).
- Section titles: start at 12% opacity and 90px low, and brighten and rise in step with the scroll until they reach the upper half of the screen.
- Content floats up piece by piece the first time it arrives (56px, 0.9s, 0.1s stagger): the focus columns, filter, project cards, experience entries, photos, contact copy and form. CSS transitions are paused during the float, then hover timing returns to normal.
- Photos in project cards and the mosaic drift 10% inside their frames with the scroll. Hover zoom uses the CSS `scale` property so it does not fight the drift.
- A 2px green reading-progress line runs along the top edge.
- The gallery ends with a "Next project" card that steps through the six projects in page order, like the project pages on tamalsen.dev.

## 14. Cards, cursor, scrolling and the photo viewer (Dec 20 revision)

- Project cards show only the image, the title (up to two lines) and the category with dates. Hovering any part of the card does three things, as on tamalsen.dev: the card lifts 4px, a round "+" fades in on the image, and the category rolls up while "View project" with a growing line rolls in. Descriptions live in the gallery, not on the card.
- Cursor ring follows closely (30% of the gap per frame) and grows only from 38px to 46px over links and buttons, with a faint fill. Nothing should feel like it flies across the screen.
- Wheel scrolling uses Lenis in lerp mode (0.07): a flick glides and settles. In-page links ease in and out (cubic) over 0.9 to 1.8s by distance. The scroll cue glides to What I Work On over 1.8s. Back to top uses a quartic ease capped at 1.6s: soft start, fast middle, soft landing.
- Outside the Lab opens a photo viewer, not a project panel: the photo at full width, a caption with its position (1 / 5) and thumbnails. Project galleries keep the side panel with Role, Tools and Result.

## 15. Hero entrance (Dec 20)

- Subtitle: "Environmental Engineering Student and Researcher." The name has a wider word gap (word-spacing 0.28em) so KHANH and NGUYEN read as two words.
- One clock for the first screen. A tiny script in the head adds `.intro` (pieces hidden); script.js adds `.go` once the hero photo and fonts are ready (1.5s at most). If scripts fail, the head script shows everything after 3s.
- Even 0.15s steps, all settled by 1.6s: photo 0s (1.6s settle), name 0.15s, subtitle types 0.3s to about 2.35s (slower on purpose, so the line reads as it appears), links 0.45s, scroll cue and back-to-top 0.6s. Rises are 0.9s.
- The back-to-top button is always on screen at the bottom right: a 56px light tile with a green arrow (48px on phones), modeled on tamalsen.dev so it is the brightest thing in that corner. Hover turns it green and lifts it 4px; a press shrinks it a touch. It glides to the top with the quartic ease.
- The menu works out the current section from scroll positions, so it is right on load and on short screens.
- After changing css/styles.css or js/script.js, bump the `?v=` tag on both links in index.html so browsers fetch the new files instead of a cached copy.
- The back-to-top button is named `lift` (class and id), not "top" or "back-to-top": ad blockers with annoyance filters hide buttons with those common names, which made it vanish for visitors using them.
- Project cards carry no plus badge on hover; the "View project" line is the cue.
- Project cards lift 10px on hover with a deeper shadow and a faint green edge.

## 16. Dec 25 update

- Hero calmed down after tamalsen.dev: name clamp(2.5rem, 7vw, 6.75rem) at weight 700 with a 0.18em word gap; subtitle weight 500, clamp(0.72rem, 1.3vw, 1.08rem); "Find me on" links 1.02rem; the photo overlay is a little darker so the text reads without shouting.
- Project grid, newest first: River Hydrokinetic Harvester (wide), then Biomethanation and Piezoelectric as half-width cards (`.pc.h`, two to a row), then four small cards. Half cards fall back to single cells when filtered or on phones.
- River Hydrokinetic Harvester is a solo, independent study and simulation only: every number on the site matches the resume (29 years of USGS data, 200 mm rotor, simulated Cp 0.282 at 0.40 m/s, 0.5 Wh/day sensor, 50 Wh storage). Do not describe any of it as measured.
- "View project" has no line beside it. Photo captions read "Title.  3 / 5" with the count in a separate green span, no middle dot.
- Resume PDF replaced with the December 25 version (B.S. in Environmental Engineering, Minor in Mathematics).
- Cursor rebuilt after tamalsen.dev: the system arrow stays visible; an 8px green dot trails it (time constant 0.09s) and a 40px ring trails further (0.16s), both eased by time so they feel the same on any refresh rate. Over links, buttons and cards the dot swells into a soft disc inside the ring; a press shrinks it a little. Only translate, scale and opacity animate. Hovering the menu dims the other links to 45%.
