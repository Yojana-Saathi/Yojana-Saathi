<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">System Design</div>
    <h1 class="ys-title">Architecture</h1>
    <p class="ys-subtitle">Component diagram, data flow, and agent pipeline</p>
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
.ys-flow{display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:center;margin:1.5rem 0}
.ys-flow-step{background:#0f172a;color:#fff;font-family:'Inter',sans-serif;font-weight:600;font-size:0.85rem;padding:0.6rem 1.2rem;border-radius:8px;white-space:nowrap}
.ys-flow-arrow{color:#0ea5e9;font-size:1.2rem;font-weight:700}
.ys-flow-step:hover{background:#0ea5e9;transform:scale(1.05);transition:all 0.2s}
</style>

## System Overview

Yojana-Saathi follows a **three-tier architecture** with a Next.js frontend, FastAPI backend, and Supabase PostgreSQL database. Two Deno Edge Functions provide reactive re-matching when data changes.

```
┌──────────────────────────────────────────────────────────────────┐
│                        Browser (User)                            │
└──────────────┬───────────────────────────────────┬───────────────┘
               │                                   │
         ┌─────▼──────┐                    ┌──────▼──────┐
         │   Vercel   │                    │   Render    │
         │  Next.js   │ ◄── HTTP/JSON ───► │   FastAPI   │
         │  Frontend  │                    │   Backend   │
         └─────┬──────┘                    └──────┬──────┘
               │                                  │
               │                           ┌──────▼──────────┐
               │                           │   Agent Pipeline │
               │                           │  ┌────────────┐  │
               │                           │  │  Intake    │  │
               │                           │  │ Eligibility│  │
               │                           │  │  Ranking   │  │
               │                           │  │  DocGap    │  │
               │                           │  │  Draft     │  │
               │                           │  └────────────┘  │
               │                           └──────┬──────────┘
               │                                  │
         ┌─────┴──────────────────────────────────┴─────────────┐
         │                   Supabase (PostgreSQL)               │
         │  ┌──────────┐  ┌──────────┐  ┌───────────────────┐   │
         │  │  Tables  │  │  RLS     │  │  Edge Functions   │   │
         │  │  7 total │  │  22 pol. │  │  (Deno, 2 fns)    │   │
         │  └──────────┘  └──────────┘  └───────────────────┘   │
         └──────────────────────────────────────────────────────┘
```

---

## Data Flow

### Anonymous Eligibility Check

```
User submits profile → POST /api/intake
  → IntakeAgent.normalize_profile()
  → EligibilityAgent.find_eligible_schemes()
  → RankingAgent.rank_schemes()
  → DocgapAgent.missing_documents()
  → Response (matches + missing docs + request_id)
  → request_id cached in memory (TTL: 1800s)

Later: GET /api/draft/{scheme_id}?request_id=xxx
  → DrafterAgent.generate_draft()
  → Response (formatted application letter)
```

### Authenticated Flow

```
User registers → Supabase Auth → JWT issued
  → Trigger: on_auth_user_created_profile
    → citizen_profiles row auto-created

POST /api/intake/auth (Authorization: Bearer <jwt>)
  → Same pipeline as anonymous
  → Results persisted to eligibility_matches
  → Trigger: trg_notify_new_match
    → notification row created for user

Edge Function: on-profile-change (webhook on citizen_profiles)
  → POST /api/internal/match-profile (with X-Internal-Secret)
  → Full re-evaluation of all schemes for that user

Edge Function: on-scheme-change (webhook on schemes)
  → Dynamic Supabase pre-filter (state, income, occupation)
  → POST /api/internal/match-scheme (with X-Internal-Secret)
  → Re-evaluate scheme for all candidate users
```

---

## Agent Pipeline

The backend's core is a deterministic pipeline of 5 agents in `Backend/agents/pipeline.py`:

<div class="ys-flow">
  <span class="ys-flow-step">📥 IntakeAgent</span>
  <span class="ys-flow-arrow">→</span>
  <span class="ys-flow-step">✅ EligibilityAgent</span>
  <span class="ys-flow-arrow">→</span>
  <span class="ys-flow-step">📊 RankingAgent</span>
  <span class="ys-flow-arrow">→</span>
  <span class="ys-flow-step">📋 DocgapAgent</span>
  <span class="ys-flow-arrow">→</span>
  <span class="ys-flow-step">📝 DrafterAgent</span>
</div>

### 1. IntakeAgent (`intake_agent.py`)

Normalizes and validates the incoming profile:

- Sanitizes free-text fields (HTML stripping, injection patterns)
- Validates numeric ranges (age 0-120, income non-negative, etc.)
- Sets sensible defaults for missing optional fields
- Returns a clean `CitizenProfile` object

### 2. EligibilityAgent (`eligibility_agent.py`)

The **deterministic rule engine** — no ML, no LLM:

Each scheme's `eligibility_rules` JSONB is evaluated dimension by dimension:

| Dimension | Logic | Penalty |
|-----------|-------|---------|
| **Age** | `min_age ≤ profile.age ≤ max_age` | -0.05 if within 2 years of boundary |
| **Income** | `profile.annual_income ≤ max_annual_income` | -0.10 if within 10% of cap |
| **Occupation** | Must match one of `allowed_occupations` (empty = any) | Binary |
| **Social Category** | Must match one of `allowed_social_categories` (empty = any) | Binary |
| **Disability** | Must match one of `required_disability_status` (empty = any) | Binary |
| **State** | Must be in `state_restricted_to` (empty = all states) | Binary |
| **Gender** | `any`, `male_only`, or `female_only` | Binary |

**Score** = geometric mean of dimension scores minus penalties.

### 3. RankingAgent (`ranking_agent.py`)

Assigns a value tier (0-5) by parsing `benefit_value_estimate` strings with keyword matching (₹, lakh, crore, year, month, one-time, etc.).

**Combined score** = `TIER_WEIGHT × tier + MATCH_WEIGHT × match_score`

**Tie-breaker**: fixed category priority (PENSION → HEALTH → EDUCATION → AGRICULTURE → HOUSING → WOMEN_CHILD → DISABILITY → OTHER), then `scheme_id`.

### 4. DocgapAgent (`docgap_agent.py`)

Queries the user's verified documents from Supabase, compares against each scheme's `required_documents` JSONB array, returns the diff as `missing_documents: list[str]`.

Falls back to `profile.gov_id_available` booleans if no verified documents exist.

### 5. DrafterAgent (`drafter_agent.py`)

Generates formal application letters:

1. Deterministic template fills in profile fields + scheme details
2. If `LLM_ENABLED=true` and Groq key available, sends to Groq for language polish
3. On LLM failure → returns clean template text + `llm_available: false` flag

---

## Component Details

### Frontend Route Groups

```
app/
├── (public)/          # Landing, schemes, about, privacy, terms
├── (auth)/            # Login, register (redirect if authenticated)
├── (app)/             # Dashboard, profile, documents, notifications,
│                      # chat, settings (redirect if unauthenticated)
└── test-agents/       # Dev harness (9 preset profiles)
```

### Backend Middleware Stack

Applied in order on every request:

1. **Rate Limiter** — 20 req/min/IP (SlowAPI, optional Redis)
2. **CORS** — Explicit allowlist, rejects wildcard `*` in production
3. **Payload Size** — 2MB max body
4. **Security Headers** — XSS, MIME-sniff, clickjack, HSTS
5. **Sanitization** — HTML, prompt injection, SQL injection, control chars
6. **Request Logging** — structlog JSON (request_id + outcome, no PII)

---

## Related

- ⚙️ **[Setup Guide](/Yojana-Saathi/Yojana-Saathi/wiki/Setup)** — Run locally
- 📡 **[API Reference](/Yojana-Saathi/Yojana-Saathi/wiki/API-Reference)** — Endpoint documentation
- 🗄️ **[Database Schema](/Yojana-Saathi/Yojana-Saathi/wiki/Database-Schema)** — Table definitions
