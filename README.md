# 🗳️ Voting App

A real-time Yes/No voting app built with Next.js and Vercel KV.

## Deploy to Vercel (5 minutes)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
gh repo create voting-app --public --push
# or push to your existing GitHub repo
```

### 2. Import to Vercel
- Go to https://vercel.com/new
- Click **"Import Git Repository"**
- Select your repo → Click **Deploy**

### 3. Add Vercel KV (for persistent votes)
After your first deploy:
1. In your Vercel project dashboard, go to **Storage** tab
2. Click **Create Database** → Choose **KV**
3. Name it (e.g. `votes-kv`) → Click **Create & Continue**
4. Click **Connect to Project** → select your project
5. Vercel automatically adds the required env vars (`KV_URL`, `KV_REST_API_URL`, etc.)
6. **Redeploy** your project (Deployments tab → ••• → Redeploy)

That's it! Your votes now persist across all visitors in real time.

---

## Local Development

```bash
npm install
npm run dev
```

> Note: For local dev, you'll need a `.env.local` file with your KV credentials from Vercel.
> Get them from: Project Settings → Environment Variables

## Customizing the Question

Edit the `<h1>` in `pages/index.js`:
```jsx
<h1 className={styles.title}>
  Do you<br />
  <span className={styles.accent}>agree?</span>
</h1>
```

Change it to whatever question you'd like!

## How It Works

- **`/pages/api/votes.js`** — GET endpoint: returns current vote counts from KV
- **`/pages/api/vote.js`** — POST endpoint: increments a vote and returns updated counts
- **`localStorage`** — prevents the same browser from voting twice
- **`@vercel/kv`** — Redis-backed key-value store for persistent counts
