# SG Pixels website

Static HTML and CSS site. Route folders intentionally mirror the clean URLs in the 2026 website plan: each route folder contains an `index.html` file. This keeps URLs such as `/services/seo/` and `/blog/` without a build step.

## Project structure

```text
SG Pixels/
├── index.html                         # Home page
├── 404.html                           # Not found page (configure on the host)
├── blog.html                          # Redirect for the old blog URL
├── robots.txt
├── sitemap.xml                        # Replace YOUR-DOMAIN-HERE before deployment
├── README.md
├── about/                             # /about/
├── services/                          # Service overview and service pages
│   ├── digital-marketing/
│   ├── design-development/
│   └── [service]/
├── portfolio/                         # Work, case studies, testimonials
├── industries/                        # Industry overview and detail pages
├── resources/                          # Resources overview
├── blog/                               # Journal and topic pages
├── knowledge-hub/
├── pricing/                            # Pricing overview and package pages
├── [Sri Lanka landing page]/           # e.g. /seo-sri-lanka/
├── contact/
├── get-a-quote/
├── [legal page]/                       # Privacy, terms, cookie policy
├── css/
│   ├── styles.css                      # Shared brand and component styles
│   └── pages.css                       # Blog, 404, route, and navigation styles
└── assets/
    ├── fonts/                          # Licensed font files, if added
    ├── icons/
    └── images/
        └── sg-pixels-logo.png
```

## Adding a page

Create a folder using the planned route name and put an `index.html` inside it. Link to the route with a trailing slash, add it to the sitemap and relevant navigation menu, and reuse the shared stylesheets and header/footer.

The Colombo landing pages are not included yet because the site plan says to add them only when search demand supports them. Legal, portfolio, case-study, and testimonial pages contain draft notices until approved copy or client material is available.

Lucide Static v1.59.0 is stored locally in assets/icons/lucide/. The interface references its local SVG sprite; the package README and ISC license are included in that folder.
