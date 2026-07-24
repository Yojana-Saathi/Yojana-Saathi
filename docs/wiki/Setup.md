<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">Getting Started</div>
    <h1 class="ys-title">Setup Guide</h1>
    <p class="ys-subtitle">Local development environment in 10 minutes</p>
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
.ys-step code{background:#f1f5f9;padding:0.2rem 0.4rem;border-radius:4px;font-family:'JetBrains Mono',monospace;font-size:0.85rem}
.ys-cmd{background:#0f172a;color:#e2e8f0;padding:0.75rem 1rem;border-radius:8px;font-family:'JetBrains Mono',monospace;font-size:0.85rem;overflow-x:auto;margin:0.5rem 0}
.ys-cmd::before{content:'$ ';color:#38bdf8}
.ys-cmd-windows::before{content:'PS> ';color:#38bdf8}
.ys-tip{background:#fef9c3;border:1px solid #facc15;border-radius:8px;padding:0.75rem 1rem;margin:1rem 0;font-size:0.9rem;color:#713f12}
.ys-tip strong{color:#a16207}
.ys-warn{background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;padding:0.75rem 1rem;margin:1rem 0;font-size:0.9rem;color:#991b1b}
.ys-warn strong{color:#dc2626}
</style>

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| **Python** | ≥ 3.12 | Backend runtime |
| **Node.js** | ≥ 22 | Frontend runtime |
| **Docker** | Latest | Containerized backend (optional) |
| **Supabase CLI** | Latest | Local Supabase (optional) |
| **Git** | Latest | Version control |

You'll also need:

- A **Supabase** account (free tier) — [supabase.com](https://supabase.com)
- A **Groq** API key (free tier, optional) — [console.groq.com](https://console.groq.com)

---

## Step-by-Step

<div class="ys-step" data-num="1">
<h3>Clone the Repository</h3>
<p>Get the code and navigate into the project root.</p>
</div>

<div class="ys-cmd">git clone https://github.com/Yojana-Saathi/Yojana-Saathi.git</div>
<div class="ys-cmd">cd Yojana-Saathi</div>

---

<div class="ys-step" data-num="2">
<h3>Backend Setup</h3>
<p>Create a virtual environment, install dependencies, and configure environment variables.</p>
</div>

**Create virtual environment & install deps:**

<div class="ys-cmd">cd Backend</div>
<div class="ys-cmd-windows">python -m venv .venv; .venv\Scripts\Activate.ps1</div>
<div class="ys-cmd-windows">pip install -r requirements.txt</div>

**On macOS / Linux:**

<div class="ys-cmd">python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt</div>

**Configure environment:**

<div class="ys-cmd-windows">copy .env.example .env</div>

Open `.env` and fill in the required values:

| Variable | Required | Description |
|----------|----------|-------------|
| `SUPABASE_URL` | ✅ | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Service role key (from Supabase dashboard) |
| `SUPABASE_JWT_SECRET` | ✅ | JWT secret (from Supabase dashboard) |
| `INTERNAL_API_SECRET` | ✅ | Create any secure random string |
| `ALLOWED_ORIGINS` | ✅ | `http://localhost:3000,http://localhost:8000` |
| `GROQ_API_KEY` | Optional | For LLM features |

<div class="ys-tip">
<strong>💡 Tip:</strong> You can find your Supabase credentials in the Dashboard → Settings → API. The JWT secret is under Settings → API → JWT Settings.
</div>

---

<div class="ys-step" data-num="3">
<h3>Frontend Setup</h3>
<p>Install Node dependencies and configure the API URL.</p>
</div>

<div class="ys-cmd-windows">cd ..\frontend</div>
<div class="ys-cmd-windows">npm install</div>

<div class="ys-cmd-windows">copy .env.local.example .env.local</div>

Edit `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

<div class="ys-step" data-num="4">
<h3>Supabase Database (Optional Local)</h3>
<p>If you have the Supabase CLI installed, you can run the database locally.</p>
</div>

<div class="ys-cmd-windows">supabase start</div>
<div class="ys-cmd-windows">supabase migration up</div>

**Or apply migrations to your remote Supabase project** via the Supabase Dashboard → SQL Editor.

<div class="ys-tip">
<strong>💡 Tip:</strong> Migrations are applied in numerical order:
<code>00000000_schema.sql</code> → <code>00000001_rls.sql</code> → <code>00000002_functions.sql</code> → <code>00000003_seed_data.sql</code>
</div>

---

<div class="ys-step" data-num="5">
<h3>Deploy Edge Functions</h3>
<p>Two Deno functions react to database changes.</p>
</div>

<div class="ys-cmd-windows">supabase functions deploy on-profile-change</div>
<div class="ys-cmd-windows">supabase functions deploy on-scheme-change</div>

**Configure webhooks** in Supabase Dashboard → Database → Webhooks:

| Webhook | Table | Events | Function |
|---------|-------|--------|----------|
| Profile Change | `citizen_profiles` | INSERT, UPDATE | `on-profile-change` |
| Scheme Change | `schemes` | INSERT, UPDATE | `on-scheme-change` |

---

<div class="ys-step" data-num="6">
<h3>Run the Application</h3>
<p>Start both servers in separate terminals.</p>
</div>

**Terminal 1 — Backend:**

<div class="ys-cmd-windows">cd Backend; uvicorn main:app --reload --port 8000</div>

**Terminal 2 — Frontend:**

<div class="ys-cmd-windows">cd frontend; npm run dev</div>

---

## Verify

| URL | What to expect |
|-----|---------------|
| `http://localhost:8000/api/health` | `{"status": "ok", "service": "yojana-saathi-api"}` |
| `http://localhost:3000` | Landing page with hero, features, FAQ |
| `http://localhost:8000/docs` | Swagger UI with all API endpoints |

---

## Docker (Alternative Backend)

If you prefer running the backend in a container:

<div class="ys-cmd-windows">cd Backend</div>
<div class="ys-cmd-windows">docker build -t yojana-saathi-api .</div>
<div class="ys-cmd-windows">docker run -p 8000:8000 --env-file .env yojana-saathi-api</div>

---

## Troubleshooting

<div class="ys-warn">
<strong>⚠️ CORS errors on frontend?</strong> Make sure <code>ALLOWED_ORIGINS</code> in the backend <code>.env</code> includes <code>http://localhost:3000</code>.
</div>

<div class="ys-warn">
<strong>⚠️ JWT verification fails?</strong> Ensure <code>SUPABASE_JWT_SECRET</code> matches the one in your Supabase Dashboard → Settings → API → JWT Settings.
</div>

<div class="ys-warn">
<strong>⚠️ Rate limited?</strong> The default rate limit is 20 requests/minute/IP. Adjust <code>RATE_LIMIT</code> in <code>.env</code> or set <code>RATE_LIMIT=100/minute</code> for development.
</div>

<div class="ys-tip">
<strong>📖 Need help?</strong> Open an issue at <a href="https://github.com/Yojana-Saathi/Yojana-Saathi/issues">github.com/Yojana-Saathi/Yojana-Saathi/issues</a>
</div>

---

## Related

- 🏗️ **[Architecture](/Yojana-Saathi/Yojana-Saathi/wiki/Architecture)** — System design
- 📡 **[API Reference](/Yojana-Saathi/Yojana-Saathi/wiki/API-Reference)** — Endpoint docs
- 🗄️ **[Database Schema](/Yojana-Saathi/Yojana-Saathi/wiki/Database-Schema)** — Tables
- 🚀 **[Deployment](/Yojana-Saathi/Yojana-Saathi/wiki/Deployment)** — Production
