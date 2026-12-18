# Vivek Kumar: Portfolio

Static portfolio site (HTML/CSS/JS, no build step). Live at https://openaxisai.com (see `CNAME`).

## Structure

```
index.html              Home page
case-study-*.html       One page per case study (case-study-fintech.html is a redirect)
css/style.css           All styles
js/script.js            Home page behaviour
js/case.js              Case-study page behaviour
js/analytics.js         Custom Google Analytics events (all pages)
js/contact.js          Builds the contact email link at runtime
js/consent.js           Cookie banner, GA Consent Mode, loads Microsoft Clarity after opt-in (must load before the Google tag)
privacy.html            Privacy and cookie information
404.html, robots.txt, sitemap.xml
assets/
  brand/                Logo, favicons, apple-touch-icon
  fonts/                Geist (self-hosted woff2, declared in css/style.css)
  web/                  All site images: cases/, gallery/ (per-project viewer sets, 1.webp...), og/, thumbnails, showreel
```

## Run locally

```
npm start
```

## Conventions

- New site images go in `assets/web/` as optimised `.webp`; avoid spaces in new file names.
- Brand files live only in `assets/brand/`; every page links its favicon from there.
