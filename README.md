# SucceedCapital Website

Static website for SucceedCapital Financial Services Limited. HTML pages share CSS and JavaScript under `assets/`; public images and SVG icons are stored under `public/`.

## Run locally

Requires Node.js. No third-party runtime packages are required.

```sh
npm start
```

Open http://localhost:3008. Set `PORT` to use a different local port.

## Verify the source

```sh
npm run check
```

The checker validates local page links, fragment targets, referenced assets and JavaScript syntax. Browser checks should also cover mobile navigation, legal-document navigation and responsive layouts.

## Pages

- Homepage: `index.html`
- Markets: `markets.html`, `forex.html`, `metals.html`, `crypto.html`, `shares.html`, `indices.html`, `commodities.html`
- Services: `account-types.html`, `platforms.html`, `promotions.html`, `partners.html`, `resources.html`, `spreads.html`
- Legal: `privacy-policy.html`, `risk-disclosure.html`, `aml-policy.html`, `deposits.html`, `restricted-countries.html`, `acknowledgement.html`
- Older page URLs are retained as redirects.

## Editing

- Main theme/navigation: `assets/css/main.css`, `assets/js/main.js`
- Homepage: `assets/css/home.css`
- Inner-page layout: `assets/css/inner-pages.css`
- Footer: `assets/css/footer-premium.css`
- Legal documents: `assets/css/legal-pages.css`
- Symbol flags/logos: `assets/js/asset-identifiers.js`, `public/asset-icons/`

Header, footer and modal markup is shared by convention across HTML files; apply changes consistently to all active pages. Preserve redirect files when reorganising content.

## Deployment and integrations

`vercel.json` configures static hosting and asset caching. No build step is needed. Exclude `node_modules`, `.git`, local PDFs and development tooling from client deployment packages.

The registration/login forms are front-end interfaces and require a real account-service integration. Replace simulated success handlers before a public launch. Social profile URLs are not configured. The footer phone number is a temporary number and should be replaced with the business contact. Review legal-policy operational commitments against the actual service before publication.

MT5 downloads link to the official provider. WebTrader access enquiries use the configured support email. The homepage 3D scene loads from its external provider and is disabled below 768px and for reduced-motion preferences.

## Third-party assets

Country flags and brand marks retain their source attribution in `public/asset-icons/SOURCES.md`. Brand marks belong to their respective owners. Trading screens in product visuals are illustrative and are labelled accordingly on the site.
