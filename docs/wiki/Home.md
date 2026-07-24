<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">v1.0.0</div>
    <div class="ys-logo">॥ योजना साथी ॥</div>
    <h1 class="ys-title">Yojana-Saathi</h1>
    <p class="ys-subtitle">Government Welfare Scheme Eligibility Engine</p>
    <div class="ys-meta">
      <span>⚡ 20+ Schemes</span>
      <span>🔐 RLS Protected</span>
      <span>🐍 FastAPI + Next.js</span>
    </div>
  </div>
  <div class="ys-wave"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,50 C360,100 720,0 1080,50 C1260,75 1350,60 1440,50 L1440,100 L0,100 Z" fill="rgba(255,255,255,0.06)"></path><path d="M0,60 C360,20 720,80 1080,40 C1260,25 1350,45 1440,60 L1440,100 L0,100 Z" fill="rgba(255,255,255,0.04)"></path></svg></div>
</div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,900&family=JetBrains+Mono:wght@400;500;600&display=swap');

.ys-header {
  position: relative;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 25%, #0ea5e9 50%, #06b6d4 75%, #0f172a 100%);
  background-size: 300% 300%;
  animation: ys-shift 12s ease infinite;
  padding: 3rem 2.5rem 2.5rem;
  border-radius: 16px;
  margin-bottom: 2rem;
  overflow: hidden;
  text-align: center;
  box-shadow: 0 8px 32px rgba(14,165,233,0.15);
}
@keyframes ys-shift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }

.ys-particle {
  position: absolute;
  width: 6px; height: 6px;
  background: rgba(255,255,255,0.3);
  border-radius: 50%;
  animation: ys-float 6s ease-in-out infinite;
  top: 15%; left: 10%;
}
.ys-p2 { top: 25%; left: 75%; animation-delay: -2s; width: 4px; height: 4px; }
.ys-p3 { top: 60%; left: 20%; animation-delay: -4s; width: 8px; height: 8px; background: rgba(56,189,248,0.4); }
.ys-p4 { top: 70%; left: 80%; animation-delay: -1s; width: 5px; height: 5px; background: rgba(6,182,212,0.4); }
@keyframes ys-float {
  0%,100% { transform: translateY(0) scale(1); opacity: 0.3; }
  50% { transform: translateY(-20px) scale(1.5); opacity: 0.8; }
}

.ys-header-content { position: relative; z-index: 2; }
.ys-badge {
  display: inline-block;
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.2);
  padding: 0.25rem 1rem;
  border-radius: 20px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  color: rgba(255,255,255,0.8);
  margin-bottom: 0.75rem;
  letter-spacing: 0.05em;
}
.ys-logo {
  font-family: 'Fraunces', serif;
  font-size: 3.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #f0f9ff 0%, #7dd3fc 50%, #fff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
  margin-bottom: 0.25rem;
  text-shadow: 0 0 40px rgba(14,165,233,0.3);
}
.ys-title {
  font-family: 'Inter', sans-serif;
  font-size: 2.8rem;
  font-weight: 800;
  color: #fff;
  margin: 0.25rem 0;
  letter-spacing: -0.02em;
}
.ys-subtitle {
  font-family: 'Inter', sans-serif;
  font-size: 1.15rem;
  font-weight: 400;
  color: rgba(255,255,255,0.75);
  margin: 0.25rem 0 1rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}
.ys-meta {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}
.ys-meta span {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.6);
  background: rgba(255,255,255,0.08);
  padding: 0.35rem 0.9rem;
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.08);
}
.ys-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 40px;
  z-index: 1;
}
.ys-wave svg { width: 100%; height: 100%; display: block; }

.ys-section { margin: 2.5rem 0; }
.ys-section h2 {
  font-family: 'Inter', sans-serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: #0f172a;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid #0ea5e9;
  display: inline-block;
  margin-bottom: 1rem;
}
.ys-card {
  background: linear-gradient(135deg, #f8fafc, #f0f9ff);
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  margin: 1rem 0;
  transition: transform 0.2s, box-shadow 0.2s;
}
.ys-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(14,165,233,0.1);
}
.ys-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; }
.ys-feature-icon { font-size: 1.8rem; margin-bottom: 0.5rem; display: block; }
.ys-card h3 { font-family: 'Inter', sans-serif; font-size: 1.1rem; font-weight: 700; color: #0f172a; margin: 0 0 0.4rem; }
.ys-card p { font-size: 0.9rem; color: #475569; line-height: 1.6; margin: 0; }
.ys-link-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.75rem; margin: 1rem 0; }
.ys-link-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1rem 1.25rem;
  text-decoration: none;
  color: #0f172a;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.2s;
}
.ys-link-card:hover {
  background: #0ea5e9;
  color: #fff;
  border-color: #0ea5e9;
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(14,165,233,0.25);
}
.ys-link-card .arrow { margin-left: auto; opacity: 0.4; }
.ys-link-card:hover .arrow { opacity: 1; }
.ys-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 0.75rem; margin: 1.5rem 0; }
.ys-stat {
  text-align: center;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  border-radius: 12px;
  padding: 1.25rem 0.75rem;
  color: #fff;
}
.ys-stat-value { font-family: 'Fraunces', serif; font-size: 2rem; font-weight: 900; color: #38bdf8; display: block; }
.ys-stat-label { font-family: 'Inter', sans-serif; font-size: 0.75rem; color: rgba(255,255,255,0.6); text-transform: uppercase; letter-spacing: 0.05em; }
</style>

## Overview

**Yojana-Saathi** (योजना साथी — "Scheme Companion") is a full-stack platform that bridges Indian citizens with government welfare schemes. A single comprehensive profile determines eligibility across 20+ central and state schemes — no browsing dozens of portals, no paperwork guesswork.

<div class="ys-stats">
  <div class="ys-stat"><span class="ys-stat-value">20+</span><span class="ys-stat-label">Schemes</span></div>
  <div class="ys-stat"><span class="ys-stat-value">7</span><span class="ys-stat-label">DB Tables</span></div>
  <div class="ys-stat"><span class="ys-stat-value">18</span><span class="ys-stat-label">API Endpoints</span></div>
  <div class="ys-stat"><span class="ys-stat-value">22</span><span class="ys-stat-label">RLS Policies</span></div>
</div>

## Quick Navigation

<div class="ys-link-grid">
  <a href="/Yojana-Saathi/Yojana-Saathi/wiki/Architecture" class="ys-link-card">🏗️ Architecture<span class="arrow">→</span></a>
  <a href="/Yojana-Saathi/Yojana-Saathi/wiki/Setup" class="ys-link-card">⚙️ Setup Guide<span class="arrow">→</span></a>
  <a href="/Yojana-Saathi/Yojana-Saathi/wiki/API-Reference" class="ys-link-card">📡 API Reference<span class="arrow">→</span></a>
  <a href="/Yojana-Saathi/Yojana-Saathi/wiki/Database-Schema" class="ys-link-card">🗄️ Database Schema<span class="arrow">→</span></a>
  <a href="/Yojana-Saathi/Yojana-Saathi/wiki/Security" class="ys-link-card">🔒 Security<span class="arrow">→</span></a>
  <a href="/Yojana-Saathi/Yojana-Saathi/wiki/Deployment" class="ys-link-card">🚀 Deployment<span class="arrow">→</span></a>
</div>

---

## Key Features

<div class="ys-grid">
  <div class="ys-card">
    <span class="ys-feature-icon">🎯</span>
    <h3>Deterministic Eligibility</h3>
    <p>100% rules-based engine — age, income, occupation, social category, disability, state, gender. No black-box decisions, reproducible results every time.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">📊</span>
    <h3>Intelligent Ranking</h3>
    <p>Schemes ranked by estimated benefit value with tie-breaking by category priority. Near-boundary penalties surface "close" matches for manual review.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">📋</span>
    <h3>Document Gap Analysis</h3>
    <p>Compares scheme requirements against user's verified documents; highlights exactly what's missing with no guesswork.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">🤖</span>
    <h3>LLM-Assisted Drafting</h3>
    <p>One-click formal application letter generation. Optional Groq-powered language polish with graceful degradation when LLM is unavailable.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">📄</span>
    <h3>OCR Document Upload</h3>
    <p>Upload Aadhaar, income certificates, and more. OCR extracts data with confidence scoring. Primary OCRSpace API with Tesseract fallback.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">🔄</span>
    <h3>Automated Re-matching</h3>
    <p>Supabase Edge Functions trigger re-evaluation when profile or scheme rules change. Users always see current matches.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">🔐</span>
    <h3>Row-Level Security</h3>
    <p>Every user-data table is scoped via <code>auth.uid() = user_id</code>. Service-role access for internal operations only.</p>
  </div>
  <div class="ys-card">
    <span class="ys-feature-icon">💬</span>
    <h3>Chat Assistant</h3>
    <p>Ask questions about schemes, eligibility, or application status. Groq-powered with graceful fallback to template responses.</p>
  </div>
</div>

---

## Tech Stack

| Tier | Technology |
|------|-----------|
| **Frontend** | Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, GSAP 3 |
| **Backend** | FastAPI, Python 3.12, Pydantic, structlog, Groq SDK |
| **Database** | PostgreSQL 15 (Supabase), uuid-ossp, GIN indexes |
| **Auth** | Supabase Auth (JWT, HS256 + ES256) |
| **Edge** | Deno (Supabase Edge Functions) |
| **Hosting** | Render (Docker), Vercel (Next.js) |
| **Monitoring** | Sentry, structlog JSON |

---

## Project Structure

```
Yojana-Saathi/
├── Backend/                  # FastAPI application
│   ├── main.py               # 18 API endpoints
│   ├── agents/               # Pipeline agents (7)
│   ├── core/                 # Auth, guardrails, config
│   ├── llm/                  # Groq client
│   ├── models/               # Pydantic models
│   └── data/                 # Scheme definitions
├── frontend/                 # Next.js application
│   ├── app/                  # App Router (4 route groups)
│   ├── components/           # React components (20+)
│   ├── contexts/             # Auth context
│   ├── hooks/                # useAuth
│   └── lib/                  # API client, Supabase, utils
├── supabase/
│   ├── migrations/           # 4 consolidated SQL migrations
│   └── functions/            # 2 Deno edge functions
└── docs/wiki/                # Wiki source
```

---

## Next Steps

- 🏗️ Dive into the **[Architecture](/Yojana-Saathi/Yojana-Saathi/wiki/Architecture)** for system design details
- ⚙️ Follow the **[Setup Guide](/Yojana-Saathi/Yojana-Saathi/wiki/Setup)** to run locally
- 📡 Explore the **[API Reference](/Yojana-Saathi/Yojana-Saathi/wiki/API-Reference)** for endpoint documentation
- 🔒 Review **[Security](/Yojana-Saathi/Yojana-Saathi/wiki/Security)** for auth and data protection
- 🚀 See **[Deployment](/Yojana-Saathi/Yojana-Saathi/wiki/Deployment)** for production setup
