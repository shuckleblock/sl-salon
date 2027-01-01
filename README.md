# SL Salon — Round Rock, TX

An artisanal, quiet-luxury website for **SL Salon** by Master Stylist **Song Lee**, located in Round Rock, Texas.

## Features
- **Complete 32-Service Menu** organized into 5 deep-linkable tabs (`#cuts`, `#perms`, `#treatments`, `#color`, `#highlights`) with pre-rendered HTML for instant indexing.
- **Interactive Before & After Transformation Slider** highlighting real Japanese Magic Straightening results.
- **Accessible Client Portfolio** with filterable URL hashes (`#color`, `#curls`, `#studio`) and keyboard-accessible lightbox viewing.
- **On-Site Square Appointments Booking** embedded directly in `book.html`, synced with Song Lee's Square Appointments app and in-person Square POS checkout.
- **2026 Local SEO & AEO Architecture**: Entity-connected JSON-LD (`HairSalon`, `Person`, `ProfilePage`, `OfferCatalog`, `ImageGallery`, `ContactPage`, `BreadcrumbList`), 1200×630 Open Graph share card, bilingual English/Korean local copy, Google Maps directions embed, `robots.txt`, `sitemap.xml`, and branded `404.html`.

## Local Preview
Open `index.html` directly in any browser, or serve locally:

```bash
python3 -m http.server 8080
```

## Deploying to GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
3. *(Recommended for Google Search & Maps)* Connect a custom domain (e.g., `slsalonroundrock.com`) under **Settings → Pages → Custom domain**, then replace `https://shuckleblock.github.io/sl-salon/` with your custom domain across `*.html`, `robots.txt`, and `sitemap.xml`.
