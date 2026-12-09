# Gomathi Muthu — Professional Portfolio

A production-quality portfolio website for **Gomathi Muthu**, Early Years & SEND Education Specialist.

Built with Next.js 16, Payload CMS 3, Cloudflare D1 (SQLite), Cloudflare R2, and Cloudflare Workers via OpenNext.

---

## Technology Stack

| Layer          | Technology                                   | Version  |
|---------------|----------------------------------------------|----------|
| Framework     | Next.js                                      | 16.3.3   |
| CMS           | Payload CMS                                  | 3.82.1   |
| Database      | Cloudflare D1 (SQLite) via `@payloadcms/db-d1-sqlite` | 3.82.1 |
| Storage       | Cloudflare R2 via `@payloadcms/storage-r2`   | 3.82.1   |
| Deployment    | Cloudflare Workers via OpenNext              | ^1.11.0  |
| Styling       | Tailwind CSS                                 | ^4.1.8   |
| Language      | TypeScript                                   | 6.0.3    |
| Runtime       | Node.js (≥24.15.0 required)                  | —        |
| Package Mgr   | Bun (as package manager only; scripts run via Node) | 1.3.7+ |

> **Important:** Bun is used for `bun install` only. All `next`, `payload`, and build scripts run under Node.js via `cross-env`. Do not use `bun run --bun` for Payload CLI commands.

---

## Quick Start (Local Development)

```bash
# 1. Install dependencies
bun install

# 2. Copy environment file
cp .env.example .env

# 3. Generate a secret
openssl rand -hex 32
# Paste the result as PAYLOAD_SECRET in .env

# 4. Generate Cloudflare types (requires wrangler auth or local dev)
bun run generate:types:cloudflare

# 5. Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.
Open [http://localhost:3000/admin](http://localhost:3000/admin) to access the CMS.

On first run, Payload will prompt you to create your first admin user.

---

## Scripts

```bash
bun run dev          # Start Next.js development server
bun run build        # Production build (Payload + Next.js)
bun run start        # Start production server locally
bun run lint         # ESLint
bun run typecheck    # TypeScript type check
bun run deploy       # Deploy to Cloudflare (D1 migrate + Workers deploy)
bun run preview      # Preview production build locally with Wrangler
```

---

## CMS Collections

| Collection           | Purpose                                   |
|---------------------|-------------------------------------------|
| Experience          | Professional timeline entries             |
| Activities          | Portfolio activities with SEND adaptations |
| Lesson Plans        | Structured lesson plans                   |
| Videos              | YouTube/Vimeo/uploaded video portfolio    |
| Case Studies        | Anonymised learning impact stories        |
| Qualifications      | Formal qualifications and certificates    |
| CPD                 | Continuous Professional Development log   |
| Downloads           | CV, lesson plans, documents               |
| Media               | Centralized media library (R2 storage)    |
| Contact Submissions | Private contact form submissions          |
| Users               | Admin accounts only (no public registration) |

### Globals

| Global        | Purpose                              |
|--------------|--------------------------------------|
| Site Settings | Name, contact, social links, CV file |
| Home Page     | Hero, statistics, values, CTA        |
| About Page    | Introduction, philosophy, strengths  |

---

## Public Routes

```
/                      Homepage
/about                 About Gomathi
/experience            Career timeline
/activities            Activity portfolio (filterable)
/activities/[slug]     Individual activity
/lesson-plans          Lesson plan portfolio (filterable)
/lesson-plans/[slug]   Individual lesson plan
/videos                Video portfolio
/videos/[slug]         Individual video
/case-studies          Anonymised case studies
/case-studies/[slug]   Individual case study
/qualifications        Qualifications gallery
/cpd                   CPD log (Completed + Planned)
/downloads             Downloadable documents
/contact               Contact form + details
/admin                 Payload CMS admin panel
```

---

## Environment Variables

See `.env.example` for all required variables.

The only required variable for local development is `PAYLOAD_SECRET`.

For production (Cloudflare), `PAYLOAD_SECRET` is stored as a Worker secret (not in `.env`).

---

## Free-Tier Considerations

This project is designed to stay well within Cloudflare's free limits:

| Resource         | Free Limit              | This project's expected usage |
|-----------------|-------------------------|-------------------------------|
| Workers requests | 100,000/day             | Very low (portfolio site)     |
| D1 reads        | 5M rows/day             | Very low                      |
| D1 writes       | 100,000/day             | Very low (admin updates only) |
| R2 storage      | 10 GB/month             | Low (images + PDFs)           |
| R2 operations   | 1M Class A, 10M Class B | Low                           |

**Growth risks:** If the portfolio receives significant traffic or large video files are uploaded directly to R2, storage/operations could grow. Use YouTube/Vimeo for all long videos.

---

## Security

- Admin authentication via Payload's built-in secure auth (JWT, httpOnly cookies)
- `PAYLOAD_SECRET` stored as an environment secret, never in Git
- No public user registration — admin-only access
- Contact form uses honeypot spam protection and input sanitization
- All public routes are read-only
- Media access is public for portfolio images; private flag available for sensitive files
- `dangerouslySetInnerHTML` used only for JSON-LD structured data (safe static string)

---

## Backup Strategy

**Source code:** Stored in Git (push to GitHub/GitLab regularly).

**D1 database content:**
```bash
# Export D1 to a local SQLite file
wrangler d1 export gomathi-portfolio --output=backup-$(date +%Y%m%d).sql --remote
```

**R2 media files:**
```bash
# List and sync R2 files locally (requires wrangler auth)
wrangler r2 object get gomathi-portfolio-media <filename>
```

Cloudflare does NOT provide unlimited automatic backups on the free tier. Run the D1 export regularly (e.g. monthly) and store the `.sql` file safely.

---

## Analytics

No analytics are pre-installed. A privacy-conscious tool (e.g. Plausible, Fathom) can be added later by:
1. Adding the script to `src/app/(frontend)/layout.tsx`
2. Not blocking the page on analytics loading

---

## Workers Free Tier Monitoring

Monitor usage in the [Cloudflare Dashboard](https://dash.cloudflare.com) under:
- **Workers & Pages → Overview** (requests)
- **D1 → your database** (read/write metrics)
- **R2 → your bucket** (storage, operations)
