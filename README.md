# Sinostar

Website for **Sinostar**, a company in Bregenz, Austria, that has been making sustainable promotional products and corporate gifts since 1980. The site is in German.

🌐 **Live:** [sinostar.at](https://sinostar.at)

## Stack

- HTML, CSS, vanilla JavaScript (ES modules)
- [GSAP](https://gsap.com/) for animations
- [Swiper](https://swiperjs.com/) for carousels
- PHP for the contact form (with reCAPTCHA)

No build step: the site is served as static files plus one PHP form handler.

## What I built

- **Responsive layout** for mobile, tablet and desktop, with separate decorative assets for smaller screens
- **Animations** with GSAP: banner, catalogue and product sections
- **Modular CSS** split into `base`, `layout`, `components`, `sections` and `pages`
- **JavaScript modules**, one per feature: header, banner, carousel, gallery, videos, contact form, cookie consent
- **Contact form** sent through PHP with reCAPTCHA. Secrets are kept in `config.php`, which is not committed (see `config.example.php`).
- **Cookie consent:** Google Analytics loads only after the visitor agrees
- **SEO:** meta tags, Open Graph preview, `LocalBusiness` structured data, `sitemap.xml`, `robots.txt`, canonical URLs
- **Performance:** WebP images, WebM/MP4 video, self-hosted fonts with preload
- **Legal pages:** Impressum, privacy policy, terms and conditions

## Project structure

```
├── index.html, about.html        # main pages
├── ligal-notice.html, privacy-policy.html, terms-conditions.html
├── css/        # base/, layout/, components/, sections/, pages/
├── js/         # one module per feature
├── vendor/     # GSAP, Swiper
├── assets/     # images, video, fonts
├── form-handler.php
└── config.example.php
```

## Run locally

Because of the PHP form, use a local PHP server:

```bash
cp config.example.php config.php   # add your own keys
php -S localhost:8000
```

The rest of the site works without PHP. Any static server will do.

---

Built by [Olga](https://ringletdev.ca) as a client project.
