# Deployment Guide — Gomathi Portfolio

This guide walks through deploying the portfolio to Cloudflare Workers with D1 and R2.
Everything described here uses Cloudflare's **free tier**.

---

## Prerequisites

- Node.js ≥ 24.15.0
- Bun ≥ 1.3.7
- A Cloudflare account (free at cloudflare.com)
- A GitHub account (for source code)

---

## Step 1: GitHub Setup

```bash
# Initialise git in the project folder
cd /path/to/gomathi-portfolio
git init
git add -A
git commit -m "Initial commit"

# Create a new repo on GitHub, then push
git remote add origin https://github.com/YOUR_USERNAME/gomathi-portfolio.git
git push -u origin main
```

> Never commit `.env`. It's in `.gitignore` by default.

---

## Step 2: Cloudflare Account Setup

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) and sign up (free).
2. Install Wrangler CLI if not already installed:
   ```bash
   bun install -g wrangler
   wrangler login
   ```
3. This will open a browser window to authorise Wrangler.

---

## Step 3: Create a D1 Database

```bash
wrangler d1 create gomathi-portfolio
```

This outputs something like:
```
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Copy the `database_id` and update `wrangler.toml`:
```toml
[[d1_databases]]
binding = "D1"
database_id = "YOUR_ACTUAL_DATABASE_ID"
database_name = "gomathi-portfolio"
remote = true
```

---

## Step 4: Create an R2 Bucket

```bash
wrangler r2 bucket create gomathi-portfolio-media
```

Confirm the bucket name matches `wrangler.toml`:
```toml
[[r2_buckets]]
binding = "R2"
bucket_name = "gomathi-portfolio-media"
```

---

## Step 5: Set Environment Variables

### PAYLOAD_SECRET (required)

Generate a secure secret:
```bash
openssl rand -hex 32
```

Store it as a Worker secret (NOT in `.env`):
```bash
wrangler secret put PAYLOAD_SECRET
# Paste the generated value when prompted
```

### NEXT_PUBLIC_SITE_URL (required)

```bash
wrangler secret put NEXT_PUBLIC_SITE_URL
# Enter: https://gomathi-portfolio.YOUR_SUBDOMAIN.workers.dev
```

You'll know the exact URL after your first deployment.

---

## Step 6: Install Dependencies

```bash
bun install
```

---

## Step 7: Run Database Migrations

```bash
# This applies the D1 schema to your remote database
bun run deploy:database
```

This runs `payload migrate` using the remote D1 binding.

---

## Step 8: Deploy

```bash
bun run deploy
```

This runs the full build and deploys to Cloudflare Workers.

After deployment, your site will be live at:
```
https://gomathi-portfolio.YOUR_SUBDOMAIN.workers.dev
```

---

## Step 9: Create Your First Admin User

After deployment, visit:
```
https://your-worker-url.workers.dev/admin
```

Payload will show a setup screen to create your first admin user.
Enter your email and a strong password.

**Save your login credentials somewhere safe.** There is no "Forgot Password" email flow by default.

---

## Step 10: Optional — Custom Domain

1. In the [Cloudflare Dashboard](https://dash.cloudflare.com), go to **Workers & Pages → your worker**.
2. Click **Custom Domains**.
3. Add your domain name.
4. Update your DNS records as instructed by Cloudflare.
5. Update `NEXT_PUBLIC_SITE_URL` to your custom domain:
   ```bash
   wrangler secret put NEXT_PUBLIC_SITE_URL
   # Enter: https://www.yourdomain.com
   ```
6. Redeploy:
   ```bash
   bun run deploy
   ```

A custom domain is **optional** — the site works perfectly on the free `workers.dev` subdomain.

---

## Backup & Export

### Database backup

```bash
# Export the entire D1 database to a local .sql file
wrangler d1 export gomathi-portfolio --output=backup-$(date +%Y%m%d).sql --remote
```

Run this monthly. Store the file in a safe location (not Git — it may contain sensitive contact form submissions).

### Source code

Your Git repository IS the source backup. Push to GitHub regularly.

### Media files

R2 does not have a one-click export. To back up individual files:
```bash
wrangler r2 object get gomathi-portfolio-media <filename> --file=<localfilename>
```

For a bulk backup, use the Cloudflare dashboard to download files, or use `rclone` with an R2 API token.

---

## Free-Tier Monitoring

Check your usage in the Cloudflare Dashboard:

- **Workers & Pages → Overview** — daily/monthly request counts (free: 100,000/day)
- **D1 → gomathi-portfolio** — read and write row counts (free: 5M reads/day, 100K writes/day)
- **R2 → gomathi-portfolio-media** — storage size and operation counts (free: 10GB storage)

For a portfolio site, you are very unlikely to exceed free limits unless the site goes viral.

---

## Re-deploying After Content Model Changes

If you add a new Payload collection or change field types, you need to run migrations again:

```bash
bun run deploy:database  # Re-runs migrations
bun run deploy:app       # Redeploys the worker
```

---

## Troubleshooting

**"D1 binding not found"** → Check `wrangler.toml` has the correct `database_id`.

**"R2 binding not found"** → Check `wrangler.toml` has the correct `bucket_name`.

**Admin login fails** → Confirm `PAYLOAD_SECRET` is set as a Worker secret (not just in `.env`).

**Images not displaying** → Check that R2 bucket is public or that the media URL is being generated correctly.

**"Worker too large" error** → The Cloudflare blog post notes the blank template may hit size limits. If this occurs, contact the Payload team's Cloudflare thread for current workarounds, or upgrade to Cloudflare Workers Paid ($5/month) to remove size limits.
