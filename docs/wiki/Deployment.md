<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">Production</div>
    <h1 class="ys-title">Deployment</h1>
    <p class="ys-subtitle">Render, Vercel, Supabase — end-to-end production setup</p>
  </div>
  <div class="ys-wave"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,50 C360,100 720,0 1080,50 C1260,75 1350,60 1440,50 L1440,100 L0,100 Z" fill="rgba(255,255,255,0.06)"></path><path d="M0,60 C360,20 720,80 1080,40 C1260,25 1350,45 1440,60 L1440,100 L0,100 Z" fill="rgba(255,255,255,0.04)"></path></svg></div>
</div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,900&family=JetBrains+Mono:wght@400;500;600&display=swap');
.ys-header{position:relative;background:linear-gradient(135deg,#0f172a 0%,#1e3a5f 25%,#0ea5e9 50%,#06b6d4 75%,#0f172a 100%);background-size:300% 300%;animation:ys-shift 12s ease infinite;padding:3rem 2.5rem 2.5rem;border-radius:16px;margin-bottom:2rem;overflow:hidden;text-align:center;box-shadow:0 8px 32px rgba(14,165,233,0.15)}
@keyframes ys-shift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.ys-particle{position:absolute;width:6px;height:6px;background:rgba(255,255,255,0.3);border-radius:50%;animation:ys-float 6s ease-in-out infinite;top:15%;left:10%}
.ys-p2{top:25%;left:75%;animation-delay:-2s;width:4px;height:4px}
.ys-p3{top:60%;left:20%;animation-delay:-4s;width:8px;height:8px;background:rgba(56,189,248,0.4)}
.ys-p4{top:70%;left:80%;animation-delay:-1s;width:5px;height:5px;background:rgba(6,182,212,0.4)}
@keyframes ys-float{0%,100%{transform:translateY(0) scale(1);opacity:0.3}50%{transform:translateY(-20px) scale(1.5);opacity:0.8}}
.ys-header-content{position:relative;z-index:2}
.ys-badge{display:inline-block;background:rgba(255,255,255,0.12);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.2);padding:0.25rem 1rem;border-radius:20px;font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:rgba(255,255,255,0.8);margin-bottom:0.75rem;letter-spacing:0.05em}
.ys-title{font-family:'Inter',sans-serif;font-size:2.8rem;font-weight:800;color:#fff;margin:0.25rem 0;letter-spacing:-0.02em}
.ys-subtitle{font-family:'Inter',sans-serif;font-size:1.15rem;font-weight:400;color:rgba(255,255,255,0.75);margin:0.25rem 0 1rem;max-width:600px;margin-left:auto;margin-right:auto}
.ys-wave{position:absolute;bottom:0;left:0;width:100%;height:40px;z-index:1}
.ys-wave svg{width:100%;height:100%;display:block}
.ys-section{margin:2.5rem 0}
.ys-section h2{font-family:'Inter',sans-serif;font-size:1.6rem;font-weight:700;color:#0f172a;padding-bottom:0.5rem;border-bottom:3px solid #0ea5e9;display:inline-block;margin-bottom:1rem}
.ys-card{background:linear-gradient(135deg,#f8fafc,#f0f9ff);border:1px solid #e2e8f0;border-radius:12px;padding:1.5rem;margin:1rem 0;transition:transform 0.2s,box-shadow 0.2s}
.ys-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(14,165,233,0.1)}
.ys-step{margin:0.75rem 0;padding:0.75rem 0 0.75rem 2rem;border-left:3px solid #0ea5e9;position:relative}
.ys-step::before{content:attr(data-num);position:absolute;left:-0.75rem;top:0.65rem;width:1.5rem;height:1.5rem;background:#0ea5e9;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Inter',sans-serif;font-size:0.75rem;font-weight:700}
.ys-step h3{font-family:'Inter',sans-serif;font-weight:600;color:#0f172a;margin:0 0 0.25rem}
.ys-step p{margin:0;color:#475569;font-size:0.9rem}
.ys-cmd{background:#0f172a;color:#e2e8f0;padding:0.75rem 1rem;border-radius:8px;font-family:'JetBrains Mono',monospace;font-size:0.85rem;overflow-x:auto;margin:0.5rem 0}
.ys-cmd::before{content:'$ ';color:#38bdf8}
.ys-tip{background:#fef9c3;border:1px solid #facc15;border-radius:8px;padding:0.75rem 1rem;margin:1rem 0;font-size:0.9rem;color:#713f12}
.ys-tip strong{color:#a16207}
.ys-warn{background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;padding:0.75rem 1rem;margin:1rem 0;font-size:0.9rem;color:#991b1b}
.ys-warn strong{color:#dc2626}
.ys-table{width:100%;border-collapse:collapse;margin:0.75rem 0;font-size:0.85rem}
.ys-table th{text-align:left;background:#f1f5f9;padding:0.5rem 0.75rem;font-family:'Inter',sans-serif;font-weight:600;color:#0f172a;border-bottom:2px solid #e2e8f0}
.ys-table td{padding:0.5rem 0.75rem;border-bottom:1px solid #f1f5f9;color:#475569;vertical-align:top}
.ys-table td:first-child{font-family:'JetBrains Mono',monospace;font-size:0.8rem}
.ys-diagram{background:#0f172a;color:#e2e8f0;padding:1.5rem;border-radius:12px;font-family:'JetBrains Mono',monospace;font-size:0.8rem;line-height:1.8;margin:1rem 0;overflow-x:auto}
</style>

## Infrastructure

```
Internet
    │
    ├── Vercel ─────────────────┐
    │   Next.js Frontend         │  DNS: your-domain.vercel.app
    │   Edge middleware           │
    │   │                        │
    │   └── /api/* rewrites ─────┤  → Render backend
    │                            │
    ├── Render ──────────────────┤
    │   Docker Container          │  Health: /api/health
    │   FastAPI + Uvicorn         │  Auto-deploy on git push
    │   Workers: 4                │
    │                            │
    └── Supabase ────────────────┘
        PostgreSQL 15
        Auth (JWT)
        Edge Functions (Deno)
        Storage (documents)
```

---

## Deployment Steps

<div class="ys-step" data-num="1">
<h3>Supabase — Project & Database</h3>
<p>Create a Supabase project and apply the database migrations.</p>
</div>

**Create project:**
1. Go to [supabase.com](https://supabase.com) → New project
2. Note your `Project URL`, `Service Role Key`, and `JWT Secret` from Settings → API

**Apply migrations** via Supabase Dashboard → SQL Editor. Run in order:

| Order | File | Contents |
|-------|------|----------|
| 1 | `supabase/migrations/00000000_schema.sql` | Tables, indexes, constraints |
| 2 | `supabase/migrations/00000001_rls.sql` | RLS policies |
| 3 | `supabase/migrations/00000002_functions.sql` | Functions and triggers |
| 4 | `supabase/migrations/00000003_seed_data.sql` | Seed data |

**Or via CLI:**
```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

---

<div class="ys-step" data-num="2">
<h3>Supabase — Edge Functions</h3>
<p>Deploy two Deno functions for reactive re-matching.</p>
</div>

```bash
# Install Supabase CLI & login
npm install -g supabase
supabase login

# Link to your project
supabase link --project-ref <your-project-ref>

# Deploy functions
supabase functions deploy on-profile-change
supabase functions deploy on-scheme-change
```

**Set secrets for Edge Functions:**

```bash
supabase secrets set INTERNAL_API_SECRET=<your-secret>
supabase secrets set FASTAPI_BACKEND_URL=<your-render-url>
supabase secrets set SUPABASE_URL=<your-project-url>
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=<your-service-key>
```

**Create database webhooks** in Supabase Dashboard → Database → Webhooks:

| Webhook | Table | Events | Function |
|---------|-------|--------|----------|
| Profile Change | `citizen_profiles` | INSERT, UPDATE | `on-profile-change` |
| Scheme Change | `schemes` | INSERT, UPDATE | `on-scheme-change` |

<div class="ys-tip">
<strong>💡 Tip:</strong> The webhook payload must include the <code>X-Internal-Secret</code> header for the backend to authenticate the request.
</div>

---

<div class="ys-step" data-num="3">
<h3>Render — Backend API</h3>
<p>Deploy the FastAPI backend as a Docker container on Render.</p>
</div>

The `render.yaml` at the project root defines the service:

```yaml
services:
  - type: web
    name: yojana-saathi-api
    env: docker
    dockerfilePath: Backend/Dockerfile
    healthCheckPath: /api/health
    plan: free
    autoDeploy: true
```

**Option A: Using render.yaml (Blueprint):**
1. Push your repo to GitHub
2. In Render Dashboard → Blueprint → Connect your repo
3. Render auto-detects `render.yaml`

**Option B: Manual setup:**
1. Render Dashboard → New Web Service → Connect your repo
2. Set:
   - **Name:** `yojana-saathi-api`
   - **Environment:** `Docker`
   - **Dockerfile Path:** `Backend/Dockerfile`
   - **Health Check:** `/api/health`

3. Add environment variables (all required):

```
SUPABASE_URL=<your-supabase-url>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
SUPABASE_JWT_SECRET=<your-jwt-secret>
INTERNAL_API_SECRET=<your-internal-secret>
ALLOWED_ORIGINS=https://your-frontend.vercel.app
ENVIRONMENT=production
LOG_JSON=true
```

**Dockerfile overview (`Backend/Dockerfile`):**
- Multi-stage build for minimal image size
- Based on `python:3.12-slim`
- Runs as non-root `app` user
- Starts with `uvicorn main:app --host 0.0.0.0 --port 10000 --workers 4`

<div class="ys-tip">
<strong>💡 Tip:</strong> Render free tier spins down after 15 minutes of inactivity. The health check keeps it warm. For zero-downtime, consider a paid plan.
</div>

---

<div class="ys-step" data-num="4">
<h3>Vercel — Frontend</h3>
<p>Deploy the Next.js frontend on Vercel.</p>
</div>

The `vercel.json` at the project root configures the deployment:

```json
{
  "buildCommand": "cd frontend && npm run build",
  "framework": "nextjs"
}
```

**Steps:**
1. Push repo to GitHub
2. Vercel Dashboard → Add New Project → Import your repo
3. Set:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build`

4. Add environment variable:
   - `NEXT_PUBLIC_API_URL` = `https://your-render-app.onrender.com`

5. Deploy

**API rewrites:** Vercel rewrites `/api/*` requests to the Render backend via `next.config.ts`:

```typescript
async rewrites() {
  return [
    {
      source: "/api/:path*",
      destination: `${process.env.NEXT_PUBLIC_API_URL}/api/:path*`,
    },
  ];
}
```

---

<div class="ys-step" data-num="5">
<h3>Verify & Monitor</h3>
<p>Confirm everything is working in production.</p>
</div>

**Health check:**
```bash
curl https://your-render-app.onrender.com/api/health
# {"status":"ok","service":"yojana-saathi-api"}
```

**Frontend:**
```bash
open https://your-frontend.vercel.app
```

**API docs:**
```bash
open https://your-render-app.onrender.com/docs
```

**Monitoring:**
- Render Dashboard → Logs (for backend)
- Vercel Dashboard → Analytics (for frontend)
- Optional: Set `SENTRY_DSN` for error tracking

---

## Environment Variables (Production)

### Backend (Render)

| Variable | Required | Production Value |
|----------|----------|-----------------|
| `ENVIRONMENT` | No | `production` |
| `ALLOWED_ORIGINS` | ✅ | `https://your-frontend.vercel.app` |
| `SUPABASE_URL` | ✅ | From Supabase Dashboard |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | From Supabase Dashboard |
| `SUPABASE_JWT_SECRET` | ✅ | From Supabase Dashboard |
| `INTERNAL_API_SECRET` | ✅ | Any secure random string |
| `LOG_JSON` | No | `true` |
| `GROQ_API_KEY` | Optional | For LLM features |
| `SENTRY_DSN` | Optional | Error tracking |
| `OCR_SPACE_API_KEY` | Optional | Document OCR |

### Frontend (Vercel)

| Variable | Required | Production Value |
|----------|----------|-----------------|
| `NEXT_PUBLIC_API_URL` | ✅ | `https://your-render-app.onrender.com` |

### Edge Functions (Supabase)

| Variable | Required | Description |
|----------|----------|-------------|
| `INTERNAL_API_SECRET` | ✅ | Must match backend |
| `FASTAPI_BACKEND_URL` | ✅ | Render URL |
| `SUPABASE_URL` | ✅ | Same as backend |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Same as backend |

---

## CI/CD

The project uses **auto-deploy** on both platforms:

| Platform | Trigger | Action |
|----------|---------|--------|
| **Render** | Git push to `main` | Auto-builds Docker image, deploys if health check passes |
| **Vercel** | Git push to `main` | Auto-builds Next.js, deploys preview + production |

---

## Troubleshooting

<div class="ys-warn">
<strong>⚠️ Backend health check failing?</strong> Check Render logs. Ensure <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> are correct.
</div>

<div class="ys-warn">
<strong>⚠️ Frontend can't reach backend?</strong> Verify <code>NEXT_PUBLIC_API_URL</code> in Vercel. CORS errors? Check <code>ALLOWED_ORIGINS</code> on Render includes the Vercel domain.
</div>

<div class="ys-warn">
<strong>⚠️ Edge Functions failing?</strong> Check Supabase Edge Function logs. Verify <code>FASTAPI_BACKEND_URL</code> and <code>INTERNAL_API_SECRET</code> match on both sides.
</div>

<div class="ys-warn">
<strong>⚠️ Database connection errors?</strong> Ensure Supabase project is not in pause mode (free tier pauses after 1 week of inactivity). Restart in Dashboard.
</div>

---

## Related

- ⚙️ **[Setup Guide](/Yojana-Saathi/Yojana-Saathi/wiki/Setup)** — Local development
- 🏗️ **[Architecture](/Yojana-Saathi/Yojana-Saathi/wiki/Architecture)** — System design
- 🔒 **[Security](/Yojana-Saathi/Yojana-Saathi/wiki/Security)** — Production security
