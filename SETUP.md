# Setup Guide — Gomathi Portfolio

> Quick-reference for getting the project running locally and deploying to Cloudflare.

---

## Step 1 — First-time Cloudflare Setup

```bash
cd /Users/sam/Documents/gomathi-portfolio

# Log in to Cloudflare (opens browser)
node_modules/.bin/wrangler login

# Create the D1 database
node_modules/.bin/wrangler d1 create gomathi-portfolio
# → Wrangler prints a database_id — copy it into wrangler.toml

# Create the R2 media bucket
node_modules/.bin/wrangler r2 bucket create gomathi-portfolio-media
```

After the D1 command, open `wrangler.toml` and replace `YOUR_D1_DATABASE_ID` with the real ID:

```toml
[[d1_databases]]
binding = "D1"
database_id = "paste-your-id-here"   # ← update this line
database_name = "gomathi-portfolio"
remote = true
```

---

## Step 2 — Set Secrets

```bash
# Generate a secure Payload secret (copy the output)
openssl rand -hex 32

# Store it as a Cloudflare Worker secret
node_modules/.bin/wrangler secret put PAYLOAD_SECRET
# → paste the generated value when prompted

# Set the public site URL
node_modules/.bin/wrangler secret put NEXT_PUBLIC_SITE_URL
# → enter: https://gomathi-portfolio.YOUR_SUBDOMAIN.workers.dev
```

> **Local dev only:** Add `PAYLOAD_SECRET` to your `.env` file as well.
> The `.env.example` file shows the format — copy it to `.env` and fill in values.

---

## Step 3 — Local Development

```bash
bun run dev
```

Then open:

- **Website:** http://localhost:3000
- **Admin panel:** http://localhost:3000/admin

On first run, Payload will prompt you to create your admin account.

---

## Step 4 — Deploy to Cloudflare

```bash
bun run deploy
```

This runs the database migration and then deploys the Worker in one step.

Your site will be live at:
```
https://gomathi-portfolio.YOUR_SUBDOMAIN.workers.dev
```

---

## Cloudflare Dashboard Settings

| What | Where | Action |
|---|---|---|
| D1 database | dash.cloudflare.com → D1 | Create or verify `gomathi-portfolio` exists |
| R2 bucket | dash.cloudflare.com → R2 | Create or verify `gomathi-portfolio-media` exists |
| Worker secrets | dash.cloudflare.com → Workers & Pages → your worker → Settings → Variables | Verify `PAYLOAD_SECRET` and `NEXT_PUBLIC_SITE_URL` are set |

---

## Environment Variables Reference

| Variable | Where it's set | Purpose |
|---|---|---|
| `PAYLOAD_SECRET` | `wrangler secret put` + `.env` (local) | Signs Payload auth tokens — keep this private |
| `NEXT_PUBLIC_SITE_URL` | `wrangler secret put` + `.env` (local) | Used for canonical URLs, OG images, sitemap |

> **Never commit `.env` to Git.** It's already in `.gitignore`.

---

## First Admin Account

After deploying (or on first `bun run dev`), go to `/admin`.

Payload shows a one-time setup screen — enter your email and a strong password.

**Save your credentials somewhere safe.** There is no email-based password reset by default.

---

## Useful Scripts

```bash
bun run dev          # Local development server
bun run build        # Production build (requires Cloudflare credentials)
bun run typecheck    # TypeScript check (no credentials needed)
bun run lint         # ESLint
bun run deploy       # Migrate D1 + deploy to Cloudflare Workers
bun run preview      # Preview production build locally via Wrangler
```

---

## Need More Detail?

- Full deployment walkthrough → [`DEPLOYMENT.md`](./DEPLOYMENT.md)
- CMS usage guide (non-technical) → [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md)
- Architecture, versions, free-tier limits → [`README.md`](./README.md)



account creation flows 


Create MongoDB Atlas (free forever)
Step 1 — Sign up: Go to → mongodb.com/atlas/register

Sign up with Google (fastest).

Step 2 — Create a free cluster:

Choose "M0" (Free tier) — it's pre-selected
Provider: AWS, Region: closest to you
Cluster name: gomathi-portfolio
Click "Create"
Step 3 — Create database user:

Username: gomathi
Password: something simple like Gomathi2025 (no special chars — avoids encoding issues)
Click "Create User"
Step 4 — Allow all IPs:

Click "Add IP Address"
Click "Allow Access from Anywhere" (0.0.0.0/0)
Click "Confirm"
Step 5 — Get connection string:

Click "Connect" on your cluster
Choose "Drivers"
Copy the URI — looks like:
