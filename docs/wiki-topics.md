# YojanaSaathi GitHub Wiki — Topics & Explanations

## 1. Home
Overview of YojanaSaathi — what it is, the problem it solves (unclaimed welfare benefits in India), and the core philosophy: deterministic eligibility matching, never an LLM decision.

---

## 2. Getting Started
- Prerequisites (Python 3.12, Node.js, Supabase account, OCRSpace API key, Gemini API key)
- Clone repo, set up backend (venv, pip install, .env), run uvicorn
- Set up frontend (npm install, .env.local, npm run dev)
- Verify health endpoint and open `localhost:3000`

---

## 3. Architecture Overview
High-level architecture diagram and description:
- **Backend**: FastAPI (Python 3.12) — agents pipeline, REST API, rate limiting, caching
- **Frontend**: Next.js 16 (React 19, TypeScript, Tailwind v4) — SSR, auth, dashboard, chat
- **Database**: Supabase (PostgreSQL + RLS, GoTrue Auth, Storage Buckets)
- **Edge Functions**: Deno (trigger re-matching on profile/scheme changes)
- **LLM**: Google Gemini (language polish only — summaries, draft letters)
- **OCR**: OCRSpace (document text extraction)

---

## 4. Deterministic Agents Pipeline
Deep dive into the 5-stage pipeline in `Backend/agents/`:

### 4.1 Intake Agent
- Normalizes + sanitizes citizen profile input
- Strips HTML/script from free-text fields
- Guards against empty-after-sanitize inputs

### 4.2 Eligibility Agent (Core)
- **7 deterministic rule checks**: age, income, occupation, social_category, disability, state, gender
- Each rule returns a boolean + confidence score (0.0–1.0)
- Boundary-sensitive scoring (e.g., age 17 vs 18 on an 18–60 scheme)
- NEVER uses AI — fully auditable

### 4.3 Ranking Agent
- Value tiering (high/medium/low based on benefit_value_estimate)
- Combined score = weight × confidence
- Deterministic tie-breaking (lexicographic by scheme_id)

### 4.4 DocGap Agent
- Computes missing documents per eligible scheme
- Cross-references citizen's available government IDs against scheme requirements
- Outputs canonical ordering of document gaps

### 4.5 Drafter Agent
- On-demand generation of pre-filled application drafts
- Template-based letter generation
- Optional LLM polish (Gemini) with graceful fallback if unavailable

---

## 5. API Reference
Full documentation of all endpoints:

### Public (No Auth)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Liveness probe |
| GET | `/api/schemes/search?q=...` | Full-text search on schemes |

### Authenticated (JWT Required)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/intake` | Submit profile → run pipeline → ranked schemes |
| GET | `/api/draft/{scheme_id}?request_id=...` | Pre-filled application draft |
| POST | `/api/documents/upload` | Upload document → OCR → pending status |
| POST | `/api/documents/{doc_id}/confirm` | Confirm OCR data → update profile |
| GET | `/api/documents` | List user's documents (signed URLs) |
| GET | `/api/notifications` | Fetch paginated notifications |
| POST | `/api/notifications/{id}/read` | Mark notification read |
| POST | `/api/chat` | Q&A chat about schemes |

### Admin (JWT + admin role)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/admin/schemes` | Insert/update scheme definitions |

### Internal (X-Internal-Secret header)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/internal/match-profile` | Recalculate on profile change |
| POST | `/api/internal/match-scheme` | Recalculate on scheme change |

---

## 6. Authentication & Authorization
- Supabase GoTrue Auth for user management
- JWT Bearer token in `Authorization` header
- Row-Level Security (RLS) on all tables — users access only own data
- Admin role for scheme management endpoints
- Internal webhook secret for Edge Function callbacks

---

## 7. Database Schema
Documentation of all 7 tables from `supabase/migrations/20260709000000_schema_setup.sql`:

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `document_types` | Lookup for document kinds | code, label |
| `citizen_profiles` | Insert-only versioned profiles | user_id, full_name, age, gender, state, annual_income, social_category, disability_status, family_size, has_bpl_card, land_owned_acres, education_level, is_current |
| `schemes` | Welfare scheme definitions | scheme_id, scheme_name, category, issuing_authority, eligibility_rules (JSONB), benefit_summary, benefit_value_estimate, required_documents (JSONB), is_active |
| `documents` | Document vault | user_id, doc_type, storage_path, verification_status, extracted_data (JSONB), extraction_confidence |
| `eligibility_matches` | Computed matches | user_id, scheme_id, match_score, missing_documents (JSONB), priority_rank |
| `notifications` | User alerts | user_id, type, payload (JSONB), read_at |
| `applications` | Application tracking | user_id, scheme_id, status, applied_at, notes |

Also covers: GIN index for FTS, `search_schemes()` function, `handle_new_match_notification()` trigger.

---

## 8. Supabase Edge Functions
- `on-profile-change`: Triggered when citizen_profile updated → recalculates all matches
- `on-scheme-change`: Triggered when scheme rules updated → recalculates affected users
- Built with Deno, deployed via Supabase CLI

---

## 9. Frontend Pages & Components
### Route Groups
- **(public)**: Landing page, schemes browse, about, terms, privacy, support, get-involved
- **(auth)**: Login, register (onboarding wizard)
- **(app)**: Dashboard (matches, checklist), documents vault, chat, notifications, profile, settings

### Shared Components
- `ui/`: Navbar, footer, button, input, card, modal, etc.
- `landing/`: Hero, features, FAQ, stats sections
- `dashboard/`: Scheme-card, document-checklist, status-tracker

---

## 10. Scheme Data Format
Structure of each scheme in `Backend/data/schemes.json` and `supabase/migrations/20260709000001_seed_schemes.sql`:

```json
{
  "scheme_id": "pm-kisan",
  "scheme_name": "PM Kisan Samman Nidhi",
  "scheme_category": "agriculture",
  "issuing_authority": "Ministry of Agriculture",
  "eligibility_rules": {
    "min_age": 18,
    "max_age": null,
    "max_annual_income": 300000,
    "allowed_occupations": ["farmer"],
    "allowed_social_categories": [],
    "required_disability_status": false,
    "state_restricted_to": [],
    "gender_restricted_to": []
  },
  "benefit_summary": "Income support of ₹6,000 per year...",
  "benefit_value_estimate": 6000,
  "required_documents": ["aadhaar", "land_record"],
  "application_url": "https://pmkisan.gov.in"
}
```

---

## 11. Environment Variables
### Backend (`Backend/.env`)
| Variable | Required | Purpose |
|----------|----------|---------|
| `SUPABASE_URL` | Yes | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Service role key |
| `SUPABASE_JWT_SECRET` | Yes | JWT decode secret |
| `INTERNAL_API_SECRET` | Yes | Webhook callback auth |
| `GEMINI_API_KEY` | No | Enables LLM polish |
| `OCR_SPACE_API_KEY` | No | OCRSpace API key |
| `SENTRY_DSN` | No | Error tracking |
| `REDIS_URL` | No | Rate-limit storage |
| `ENVIRONMENT` | No | dev/prod |
| `RATE_LIMIT` | No | Default 20/min |
| `LLM_ENABLED` | No | Master LLM switch |

### Frontend (`Frontend/.env.local`)
| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `NEXT_PUBLIC_API_URL` | Backend API URL |

---

## 12. Security Model
- Explicit CORS allowlist (rejects wildcard `*`)
- Per-IP rate limiting (SlowAPI + optional Redis)
- JWT authentication + Supabase RLS on all tables
- Internal webhook secrets for callback endpoints
- HTML/script sanitization on free-text profile fields
- PII-safe logging (profile never logged)
- Standardized error shapes (no traceback leaks)
- Non-root Docker container
- `pip-audit` in CI for dependency vulnerability scanning

---

## 13. Testing
- **Framework**: pytest 9.1.1 + pytest-asyncio
- **Test count**: 119 tests (8 files)
- **Run**: `python -m pytest Backend -q`
- **Coverage**: Each agent in isolation + integration + API-level + Supabase auth
- **Mocking**: `MockSupabaseClient` pattern in conftest.py

---

## 14. Deployment
### Backend (Render)
- Docker multi-stage build (`Backend/Dockerfile`)
- Render Blueprint IaC (`render.yaml`) — web service, health check, env vars
- Non-root user, stdlib health check

### Frontend (Vercel)
- `npm run build && npm start`
- Vercel project config in `.vercel/`

---

## 15. CI/CD
- **GitHub Actions** (`backend-ci.yml`):
  - `test`: Python 3.12, pip install, pytest
  - `audit`: pip-audit vulnerability scan
- Triggers: pushes to `main` + PRs touching `Backend/` or workflow file

---

## 16. LLM Integration
- **Provider**: Google Gemini (`google-genai` 2.10)
- **Purpose**: Language polish ONLY — rewrites benefit summaries and application draft letters
- **Fallback**: If LLM unavailable/timeout, falls back to template text
- **Configuration**: GEMINI_API_KEY, GEMINI_MODEL (`gemini-2.0-flash`), GEMINI_FALLBACK_MODEL (`gemini-1.5-flash`), GEMINI_TIMEOUT_SECONDS (8s), LLM_ENABLED flag
- **Principle**: Eligibility decisions are **never** made by AI — deterministic rule engine only

---

## 17. OCR Integration
- **Provider**: OCRSpace
- **Purpose**: Extract text from uploaded document images
- **Workflow**: Upload → OCR → extracted_data + confidence → user confirms → profile updated
- **Storage**: Supabase Storage Buckets (signed URLs, 300s TTL)

---

## 18. Scheme Categories
List and explanation of welfare scheme categories currently supported:
- Agriculture (e.g., PM-Kisan)
- Education (e.g., scholarships)
- Health (e.g., Ayushman Bharat)
- Housing (e.g., PM Awas Yojana)
- Social Welfare (e.g., pensions, disability benefits)
- Employment (e.g., MGNREGA)
- Food Security (e.g., NFSA/ration)

---

## 19. Rate Limiting & Caching
- **Rate Limiting**: SlowAPI middleware, configurable via `RATE_LIMIT` env var (default 20 requests/minute per IP)
- **Redis Backend**: Optional `REDIS_URL` for distributed rate limiting across multiple instances
- **Request Cache**: In-memory TTL/LRU cache for citizen profiles (default 30 min TTL, 1000 entries)
- Configurable via `REQUEST_CACHE_TTL_SECONDS` and `REQUEST_CACHE_MAX_SIZE`

---

## 20. Observability
- **Logging**: structlog — structured JSON logs, PII-safe
- **Error Tracking**: Sentry (optional, via `SENTRY_DSN`)
- **Health Check**: `GET /api/health` returns `{"status":"ok","agents_online":[...]}`
- **Log Levels**: Configurable via `LOG_LEVEL` (default INFO), JSON output toggle via `LOG_JSON`

---

## 21. Contributing Guide
Link to `CONTRIBUTING.md` with:
- Project structure overview
- Core ownership (backend: @PREMRAJESH, frontend: @Dvij-Joshi)
- Development workflow, branching strategy
- Commit conventions, PR checklist
- Code standards

---

## 22. Issue Templates
Available templates in `.github/ISSUE_TEMPLATE/`:
1. Bug Report
2. Feature Request
3. Agent Behavior Report
4. API Contract Change
5. Integration Blocker
6. Task Handoff
7. Documentation Request
8. Security Hardening
9. Scheme Data Correction

---

## 23. Versioning & Releases
- Pre-1.0 versioning (`v0.x.y`)
- Minor versions (`v0.x.0`) = product milestones
- Patch versions (`v0.x.y`) = stability/CI/polish
- Release notes in `RELEASES.md`
- Current release: v0.4.2 — Open-Source Governance and Community Readiness

---

## 24. FAQ
- How is eligibility determined? (Deterministic rule engine, never AI)
- What data is stored? (Citizen profiles, documents, matches)
- How is data protected? (RLS, encryption, PII-safe logging)
- Can I add a new scheme? (Yes — via admin API or migration)
- Do I need a Gemini API key? (No — LLM polish is optional, graceful degradation)
- What happens if OCR fails? (User can manually confirm/reject extracted data)
- Is this a government project? (No — it's an open-source community project)
