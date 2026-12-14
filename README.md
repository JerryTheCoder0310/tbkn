# Khanh Nguyen: portfolio

Static site. No build step, no framework.

```
index.html
css/styles.css
js/script.js
assets/images/
STYLE_GUIDE.md
```

Run locally: `python3 -m http.server 8765`, then open http://localhost:8765.

Read `STYLE_GUIDE.md` before editing copy or styles.

The resume lives at `assets/TranBaoKhanhNguyen_Resume.pdf`. Replace that file to update it. The contact form sends to the Google Apps Script URL set in `SCRIPT_URL` in the contact form section of `js/script.js`. GSAP is bundled at `js/vendor/gsap.min.js` for the send button. Project gallery content lives in the `PROJECTS` object at the top of `js/script.js`.

Layout inspired by tamalsen.dev. All text, projects and images are Khanh's own.

Vendored libraries: GSAP 3.12.5 with ScrollTrigger (send button and scroll motion) and Lenis 1.1.13 (smooth scrolling) in `js/vendor/`.

When the site is hosted, change `og:image` in `index.html` to the full URL of `assets/images/hero-stream.jpg` so link previews on LinkedIn and in messages show the photo.
