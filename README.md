# 15D Wings™ Broker School

A public, static-first education and broker help destination for the private aviation charter industry.

## Local preview
Serve this directory with any static HTTP server. No build step or client-side rendering is required.

## Deployment
Designed for Cloudflare Pages or any static host. Publish the repository root as the output directory. Configure the production hostname after the Pages project is created:
- School: `school.15dwings.com.ng`
- Help centre: initially available at `/help/`; can be mapped to `help.15dwings.com.ng` using a separate Pages project or routing rule.

## Content principles
- Public educational content only. Never publish private mission records, operator records, ORM assessments, internal decision thresholds, credentials, or confidential procedures.
- Each lesson is a standalone, crawlable HTML document.
- Review legal, regulatory, and operational content before publication.

## Structure
- `/index.html` — school landing page
- `/school/` — curriculum and lessons
- `/help/` — public broker help articles
- `/assets/` — shared design system and progressive enhancement
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` — discovery files
