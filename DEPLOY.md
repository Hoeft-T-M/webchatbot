# Deploy Hoeft T&M Chatbot (Vercel + Render, free tier)

Easiest and cheapest: **frontend on Vercel**, **backend on Render**. Both have free tiers.

---

## 1. Push your code to GitHub

If you haven’t already:

```bash
cd /path/to/chatbot
git init
git add .
git commit -m "Prepare for deployment"
# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

---

## 2. Deploy the backend on Render

1. Go to **[render.com](https://render.com)** and sign up (GitHub login is fine).
2. **New** → **Web Service**.
3. Connect your GitHub repo (authorize if needed). Select the **chatbot** repo.
4. Configure:
   - **Name:** `hoeft-chatbot-api` (or any name).
   - **Region:** Pick one close to you.
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. **Environment** tab → Add:
   - `OPENAI_API_KEY` = your OpenAI API key (required).
   - `FRONTEND_URL` = leave empty for now; you’ll set it after Vercel (e.g. `https://your-app.vercel.app`).
6. Click **Create Web Service**. Wait for the first deploy to finish.
7. Copy your backend URL from the top of the dashboard (e.g. `https://hoeft-chatbot-api.onrender.com`). You’ll need it for the frontend and for CORS.

**Optional:** In the same service, go to **Environment** and set:
- `FRONTEND_URL` = your Vercel URL (e.g. `https://hoeft-tm-chatbot.vercel.app`) after you deploy the frontend. This restricts CORS to your app.

---

## 3. Deploy the frontend on Vercel

1. Go to **[vercel.com](https://vercel.com)** and sign up (GitHub login is fine).
2. **Add New** → **Project** → Import your **chatbot** repo.
3. Configure:
   - **Root Directory:** click **Edit** and set to `frontend`.
   - **Framework Preset:** Next.js (should auto-detect).
   - **Build Command:** `npm run build` (default).
   - **Output Directory:** leave default.
4. **Environment Variables** → Add:
   - Name: `NEXT_PUBLIC_API_URL`
   - Value: your Render backend URL **with no trailing slash** (e.g. `https://hoeft-chatbot-api.onrender.com`).
5. Click **Deploy**. Wait for the build to finish.
6. Copy your frontend URL (e.g. `https://hoeft-tm-chatbot.vercel.app`).

---

## 4. Lock CORS to your frontend (recommended)

1. In **Render**, open your backend service → **Environment**.
2. Add or set:
   - `FRONTEND_URL` = your full Vercel URL (e.g. `https://hoeft-tm-chatbot.vercel.app`).
3. Save. Render will redeploy; after that, only that origin can call your API.

---

## 5. Test

- Open your Vercel URL. You should see the chatbot.
- Send a message; it should hit the Render backend and return a response.
- If you see CORS errors, double-check `FRONTEND_URL` on Render (exact URL, no trailing slash) and that `NEXT_PUBLIC_API_URL` on Vercel is your Render backend URL.

---

## Summary

| Where   | What to set |
|--------|-------------|
| Render | `OPENAI_API_KEY`, optional `FRONTEND_URL` (your Vercel URL) |
| Vercel | `NEXT_PUBLIC_API_URL` = your Render backend URL (no trailing slash) |

**Cost:** Free tier on both. Render free tier may spin down after inactivity; the first request after a while can be slow until it wakes up.
