# Yojana-Saathi

> **A government welfare-scheme eligibility engine** — citizens submit a single profile and instantly discover which of 20+ Indian government schemes they qualify for, ranked by value, with missing-document detection and auto-drafted application letters.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [System Components](#system-components)
  - [Frontend (Next.js)](#frontend-nextjs)
  - [Backend (FastAPI)](#backend-fastapi)
  - [Database (PostgreSQL / Supabase)](#database-postgresql--supabase)
  - [Edge Functions (Deno)](#edge-functions-deno)
- [Agent Pipeline](#agent-pipeline)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Security](#security)
- [Deployment](#deployment)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Yojana-Saathi ("Scheme Companion") is a full-stack platform that bridges the gap between Indian citizens and welfare schemes. Instead of manually browsing dozens of government portals to check eligibility, a user fills out a **single comprehensive profile** (demographics, income, occupation, social category, disability, land ownership, education, family size). The system:

1. **Deterministically evaluates** eligibility against 20+ central and state schemes using a rule engine — no ML, no LLM decisions.
2. **Ranks matches** by estimated benefit value.
3. **Detects missing documents** required for each scheme.
4. **Drafts formal application letters** with optional LLM polish.
5. **Manages the full lifecycle** from matching → document upload → application tracking.

---

## Key Features

| Feature | Description |
|---|---|
| **Anonymous eligibility check** | No account required — submit a profile and get instant results via a shareable request ID. |
| **Authenticated dashboard** | Persistent matches, document vault, notification center, application tracking. |
| **Deterministic rule engine** | 100% rules-based eligibility — age, income, occupation, social category, disability, state, gender. No black-box decisions. |
| **Intelligent ranking** | Schemes ranked by estimated benefit value with tie-breaking by category priority. |
| **Document gap analysis** | Compares scheme requirements against user's verified documents; highlights what's missing. |
| **OCR document upload** | Upload Aadhaar, income certificates, etc.; OCR extracts data with confidence scoring. |
| **Auto-drafted applications** | One-click draft generation with formal letter templates; optional LLM refinement. |
| **LLM chat assistant** | Ask questions about schemes, eligibility, or application status (Groq-powered, graceful fallback). |
| **Supabase RLS** | Row-Level Security ensures users see only their own data. |
| **Automated re-matching** | Edge Functions trigger re-evaluation when profile or scheme rules change. |
| **Rate limiting & security** | Per-IP rate limiting, payload size enforcement, security headers, scanner blocking. |

---

## Tech Stack

```
┌─────────────────────────────────────────────────────────┐
│                    Yojana-Saathi                         │
├────────────┬──────────────┬──────────────┬───────────────┤
│  Frontend  │   Backend    │  Database    │   Edge (Deno) │
│  Next.js   │   FastAPI    │  PostgreSQL  │   Supabase    │
│  React 19  │   Python 3.12│  Supabase    │   Functions   │
│  Tailwind 4│   Groq SDK   │  RLS/Policies│   Webhooks    │
│  TypeScript│   Supabase   │  uuid-ossp   │               │
│  GSAP      │   Pydantic   │  GIN indexes │               │
│  Lucide    │   structlog  │              │               │
└────────────┴──────────────┴──────────────┴───────────────┘
```

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.2.10 | React framework (App Router) |
| **React** | 19.2.7 | UI library |
| **TypeScript** | 5.3+ | Type safety |
| **Tailwind CSS** | 4.3.2 | Utility-first styling |
| **GSAP** | 3.15.0 | Animations (hero scene, page transitions) |
| **Supabase SSR** | 0.12.1 | Auth client (server-side rendering) |
| **Supabase JS** | 2.110.2 | Database client |
| **Fraunces / Inter / JetBrains Mono** | — | Typography (display, body, mono) |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| **FastAPI** | latest | Python async web framework |
| **Python** | 3.12 | Runtime |
| **Pydantic** | latest | Request/response validation |
| **Groq SDK** | latest | LLM inference (llama-3.3-70b) |
| **Supabase Python** | latest | Database access (service-role + user-JWT) |
| **PyJWT** | latest | JWT verification (HS256 + ES256) |
| **SlowAPI** | latest | Per-IP rate limiting |
| **structlog** | latest | Structured JSON logging |
| **httpx** | latest | Async HTTP client |
| **Sentry SDK** | latest | Error monitoring |

### Infrastructure

| Service | Purpose |
|---|---|
| **Render** | Backend hosting (Docker, free tier) |
| **Vercel** | Frontend hosting (Next.js) |
| **Supabase** | Database + Auth + Edge Functions |
| **Groq Cloud** | LLM inference |

---

## Architecture

![System Architecture](/assets/system-architecture.svg)

### Data Flow (High-Level)

```
User → Browser → Next.js (Vercel)
                    │
                    ▼
           FastAPI Backend (Render)
                    │
                    ▼
            Agent Pipeline
  ┌──────────────────────────────────┐
  │ Intake → Eligibility → Ranking    │
  │    → DocGap → Draft               │
  └──────────────────────────────────┘
                    │
                    ▼
           Supabase PostgreSQL
           (Tables + RLS + Indexes)
                    │
                    ▼
           Edge Functions (Deno)
     (on-profile-change, on-scheme-change)
                    │
                    ▼
         FastAPI (re-match endpoint)
```

### Flow Details

**Anonymous flow:**
```
POST /api/intake (profile data)
  → IntakeAgent.normalize_profile()
  → EligibilityAgent.find_eligible_schemes()
  → RankingAgent.rank_schemes()
  → DocgapAgent.missing_documents()
  → Response (matches + missing docs)
  → request_id cached for 30 minutes
GET /api/draft/{scheme_id}?request_id=xxx
  → DrafterAgent.generate_draft()
  → Response (formal application letter)
```

**Authenticated flow:**
```
User registers/signs in → Supabase Auth → JWT
  → Trigger: on_auth_user_created_profile
    → citizen_profiles row auto-created from metadata
  
POST /api/intake/auth (JWT)
  → Same pipeline as anonymous
  → Results persisted to eligibility_matches table
  → Trigger: trg_notify_new_match
    → notification row created

Edge Function (on profile change):
  → POST /api/internal/match-profile
    → Re-evaluates all schemes for that user

Edge Function (on scheme change):
  → Dynamic Supabase pre-filter (state, income, occupation)
  → POST /api/internal/match-scheme
    → Re-evaluates all candidate users for that scheme
```

---

## System Components

### Frontend (Next.js)

#### Route Groups

```
app/
├── (public)/          # Unauthenticated pages
│   ├── page.tsx       # Landing (hero, stats, features, FAQ)
│   ├── about/
│   ├── schemes/       # Browse all schemes
│   │   └── [id]/      # Scheme detail
│   ├── privacy/
│   ├── terms/
│   ├── support/
│   └── get-involved/
├── (auth)/             # Authentication pages (redirect if logged in)
│   ├── login/
│   └── register/       # Multi-step registration form
├── (app)/              # Authenticated pages (redirect if logged out)
│   ├── dashboard/      # User's matches, scheme cards, status tracker
│   ├── profile/        # 4-tab profile editor
│   ├── documents/      # Document upload (8 types), OCR, confirm
│   ├── notifications/  # Tabs: All / Unread, mark-as-read
│   ├── chat/           # Full-page LLM assistant
│   └── settings/       # 4-tab preferences (persisted to localStorage)
└── test-agents/        # Dev harness with 9 preset profiles
```

#### Key Components

| Component | File | Purpose |
|---|---|---|
| `Navbar` | `components/ui/navbar.tsx` | Top navigation with auth-aware links |
| `Footer` | `components/ui/footer.tsx` | Site footer with links |
| `Hero` | `components/landing/hero.tsx` | Landing page hero with animated scene |
| `HeroScene` | `components/landing/hero-scene.tsx` | GSAP-animated 3D-ish background |
| `Features` | `components/landing/features.tsx` | Feature grid on landing |
| `FAQ` | `components/landing/faq.tsx` | Accordion FAQ section |
| `StatsBar` | `components/landing/stats-bar.tsx` | Animated statistics counters |
| `DemoWidget` | `components/landing/demo-widget.tsx` | Quick demo eligibility check |
| `SchemeCard` | `components/dashboard/scheme-card.tsx` | Scheme match card |
| `StatusTracker` | `components/dashboard/status-tracker.tsx` | Application lifecycle progress |
| `DocumentChecklist` | `components/dashboard/document-checklist.tsx` | Missing documents list |
| `PageTransition` | `components/ui/page-transition.tsx` | GSAP page enter/exit animations |
| `SplashProvider` | `components/ui/splash-provider.tsx` | Splash screen on load |
| `ChatFloatingButton` | `components/ui/chat-floating-button.tsx` | Floating chat trigger |
| `FormattedMessage` | `components/ui/formatted-message.tsx` | Markdown-rendered chat messages |
| `ConfidenceBadge` | `components/ui/confidence-badge.tsx` | OCR confidence indicator |

#### Client-Side Data Flow

All API calls go through `lib/api.ts`, which provides typed fetch wrappers:

```typescript
// lib/api.ts — key exports
submitIntake(profile)         → POST /api/intake
submitIntakeAuth(profile)     → POST /api/intake/auth
fetchAllSchemes()             → GET /api/schemes
fetchSchemeById(id)           → GET /api/schemes/{id}
getUserMatches()              → GET /api/dashboard
getDraft(schemeId, requestId) → GET /api/draft/{schemeId}
listDocuments()               → GET /api/documents
uploadDocument(file, docType) → POST /api/documents/upload
confirmDocument(id, data)     → POST /api/documents/{id}/confirm
listNotifications()           → GET /api/notifications
markNotificationRead(id)      → POST /api/notifications/{id}/read
sendChatMessage(message)      → POST /api/chat
```

---

### Backend (FastAPI)

#### Route Reference

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Liveness probe |
| `POST` | `/api/intake` | Public | Anonymous eligibility check → returns `request_id` |
| `POST` | `/api/intake/auth` | Bearer JWT | Authenticated eligibility check → persists matches |
| `GET` | `/api/draft/{scheme_id}` | Public (via `request_id` query) | Draft application letter (anonymous) |
| `GET` | `/api/draft/user/{scheme_id}` | Bearer JWT | Draft application letter (authenticated) |
| `GET` | `/api/schemes` | Public | List all schemes |
| `GET` | `/api/schemes/{scheme_id}` | Public | Scheme detail |
| `GET` | `/api/stats` | Public | Aggregate platform statistics |
| `GET` | `/api/dashboard` | Bearer JWT | User's matches, documents, notifications summary |
| `GET` | `/api/documents` | Bearer JWT | List user's documents |
| `POST` | `/api/documents/upload` | Bearer JWT | Upload document file → OCR extraction |
| `POST` | `/api/documents/{doc_id}/confirm` | Bearer JWT | Confirm/reject OCR extracted data |
| `GET` | `/api/notifications` | Bearer JWT | List user's notifications (paginated) |
| `POST` | `/api/notifications/{id}/read` | Bearer JWT | Mark notification as read |
| `POST` | `/api/chat` | Bearer JWT | Send message to LLM assistant |
| `POST` | `/api/internal/match-profile` | `X-Internal-Secret` | Admin: re-match all schemes for a user |
| `POST` | `/api/internal/match-scheme` | `X-Internal-Secret` | Admin: re-match all users for a scheme |
| `POST` | `/api/internal/profile` | `X-Internal-Secret` | Admin: read/write profile |
| `POST` | `/api/admin/refresh-matches` | `X-Internal-Secret` | Admin: global re-match |

#### Middleware Stack (applied in order)

1. **Rate Limiter** — 20 requests/minute per IP (default; configurable)
2. **CORS** — Explicit allowlist (never wildcard); production rejects `*`
3. **Payload Size Limit** — 2MB max body
4. **Security Headers** — `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, `Strict-Transport-Security`
5. **Sanitization** — HTML stripping, prompt-injection patterns, SQL-injection patterns, control-character flooding
6. **Request Logging** — structured JSON via `structlog` (logs request_id + outcome, never PII)

---

### Database (PostgreSQL / Supabase)

7 tables across 4 migration files:

| Migration | File | Contents |
|---|---|---|
| `00000000_schema.sql` | `supabase/migrations/` | All 7 `CREATE TABLE` statements, indexes, inline constraints |
| `00000001_rls.sql` | `supabase/migrations/` | `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` + 22 `CREATE POLICY` statements |
| `00000002_functions.sql` | `supabase/migrations/` | 3 functions + 2 triggers |
| `00000003_seed_data.sql` | `supabase/migrations/` | 10 document types + 20 scheme seed rows |

Full schema documentation in the [Database Schema](#database-schema) section.

---

### Edge Functions (Deno)

Two Supabase Edge Functions act as reactive webhook handlers:

#### `on-profile-change`

- **Trigger:** Database webhook on `citizen_profiles` INSERT/UPDATE
- **Condition:** `record.is_current == true`
- **Action:** Calls `POST /api/internal/match-profile` on the FastAPI backend with the user's `user_id`
- **Purpose:** Re-evaluates all schemes when a user updates their profile

#### `on-scheme-change`

- **Trigger:** Database webhook on `schemes` INSERT/UPDATE
- **Condition:** `eligibility_rules` changed (or INSERT) AND `is_active == true`
- **Action:**
  1. Builds a dynamic Supabase query to pre-filter candidate users by state, income, and occupation (avoids trivially ineligible users)
  2. Calls `POST /api/internal/match-scheme` on the FastAPI backend with `scheme_id` + candidate user IDs
- **Purpose:** Re-evaluates all users when scheme rules change

---

## Agent Pipeline

The heart of the backend is a deterministic multi-agent pipeline defined in `Backend/agents/pipeline.py`:

```
Input (CitizenProfile)
  │
  ▼
┌─────────────────────────────────────┐
│ IntakeAgent                         │
│   normalize_profile()               │
│   • Sanitize free-text fields        │
│   • Validate ranges (age, income)    │
│   • Set defaults for missing fields  │
└─────────────────────────────────────┘
  │
  ▼
┌─────────────────────────────────────┐
│ EligibilityAgent                    │
│   find_eligible_schemes()           │
│   • Load all schemes from cache      │
│   • For each scheme, evaluate:      │
│     - Age range (with 2yr boundary  │
│       penalty: -0.05)               │
│     - Income cap (with 10% boundary │
│       penalty: -0.10)               │
│     - Occupation (OR list, empty=any)│
│     - Social category (OR/any)       │
│     - Disability (OR/any)            │
│     - State restriction (empty=all)  │
│     - Gender restriction (any/male/  │
│       female)                        │
│   • Geometric mean of dimension      │
│     scores → final score             │
│   • Returns: list of (scheme, score, │
│     eligible_boolean)                │
└─────────────────────────────────────┘
  │
  ▼
┌─────────────────────────────────────┐
│ RankingAgent                        │
│   rank_schemes()                    │
│   • Parse benefit_value_estimate     │
│     → assign value tier (0-5)       │
│   • Combined score =                 │
│     TIER_WEIGHT * tier +             │
│     MATCH_WEIGHT * match_score       │
│   • Tie-breaker: category priority   │
│     (pension > health > ...)         │
│   • Returns: sorted list             │
└─────────────────────────────────────┘
  │
  ▼
┌─────────────────────────────────────┐
│ DocgapAgent                         │
│   missing_documents()               │
│   • Query user's verified documents  │
│   • Compare against scheme's         │
│     required_documents               │
│   • Returns: list of missing codes   │
└─────────────────────────────────────┘
  │
  ▼
Output (PipelineOutput):
  • matches: list of (scheme, score, rank, missing docs)
  • summary statistics (total matched, total value)
```

### DrafterAgent (separate flow)

```
GET /api/draft/{scheme_id}?request_id=xxx
GET /api/draft/user/{scheme_id} (JWT)
  │
  ▼
┌─────────────────────────────────────┐
│ DrafterAgent                        │
│   generate_draft()                  │
│   • Template-based letter structure  │
│   • Fill in user profile fields      │
│   • Fill in scheme details           │
│   • If LLM enabled: polish language  │
│     via Groq (graceful on failure)   │
│   • Returns: formatted draft letter  │
└─────────────────────────────────────┘
```

### DocumentAgent (OCR)

```
POST /api/documents/upload (file + doc_type)
  │
  ▼
┌─────────────────────────────────────┐
│ DocumentAgent                       │
│   extract_text()                    │
│   • Primary: OCRSpace API            │
│   • Fallback: Tesseract (local)      │
│   • Parse extracted text → fields    │
│   • Assign confidence score          │
│   • Store in documents table         │
│   • Return: parsed data + confidence │
└─────────────────────────────────────┘
```

### Key Design Decisions

| Decision | Rationale |
|---|---|
| **No LLM in eligibility** | 100% deterministic rules — citizens must get reproducible results. LLM is only for language polish and chat. |
| **Near-boundary penalties** | A user 1-year above age limit gets -0.05 score instead of binary reject. This surfaces "close" matches for manual review. |
| **Geometric mean scoring** | A single zero dimension zeros the score, but penalties are subtracted from the geometric mean — partial matches rank appropriately. |
| **Value tier parsing** | Keyword matching on benefit strings (₹, lakh, year, month, one-time) → normalizes disparate scheme benefit descriptions into comparable tiers. |
| **Graceful LLM degradation** | If Groq is down or key missing, the system returns template text + a "LLM unavailable" flag. Never fails open. |

---

## Database Schema

### Entity-Relationship

```
auth.users
    │
    ├── citizen_profiles (1:1, user_id FK)
    │
    ├── documents (1:N, user_id FK)
    │   └── doc_type FK → document_types(code)
    │
    ├── eligibility_matches (1:N, user_id FK)
    │   └── scheme_id FK → schemes(id)
    │
    ├── notifications (1:N, user_id FK)
    │
    └── applications (1:N, user_id FK)
        └── scheme_id FK → schemes(id)
```

### Table Details

#### `document_types` (Lookup)

| Column | Type | Constraints |
|---|---|---|
| `code` | `TEXT` | `PRIMARY KEY` |
| `label` | `TEXT` | `NOT NULL` |

**Seed values:** aadhaar, income_certificate, caste_certificate, ration_card, domicile_certificate, disability_certificate, land_record, bank_passbook, voter_id, education_marksheet

**RLS:** Public read (`SELECT TO public`)

---

#### `citizen_profiles`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` |
| `full_name` | `TEXT` | `NOT NULL` |
| `age` | `INTEGER` | `NOT NULL` |
| `gender` | `TEXT` | `NOT NULL` |
| `state` | `TEXT` | `NOT NULL` |
| `district` | `TEXT` | `NOT NULL` |
| `annual_income` | `NUMERIC` | `NOT NULL` |
| `occupation` | `TEXT` | `NOT NULL` |
| `social_category` | `TEXT` | `NOT NULL` |
| `disability_status` | `TEXT` | `NOT NULL` |
| `family_size` | `INTEGER` | `NOT NULL` |
| `has_bpl_card` | `BOOLEAN` | `NOT NULL` |
| `land_owned_acres` | `NUMERIC` | `NOT NULL` |
| `education_level` | `TEXT` | `NOT NULL` |
| `is_current` | `BOOLEAN` | `NOT NULL DEFAULT true` |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**Constraints:** `UNIQUE(user_id)` — one profile per user

**Index:** `(user_id, is_current)` for Edge Function queries

**Auto-creation:** On `auth.users` INSERT, `handle_new_user_profile()` trigger copies `raw_user_meta_data` into this table. Existing profiles are preserved via `ON CONFLICT (user_id) DO NOTHING`.

**RLS:** User-scoped CRUD (`auth.uid() = user_id`)

---

#### `schemes`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `scheme_id` | `TEXT` | `UNIQUE NOT NULL` |
| `scheme_name` | `TEXT` | `NOT NULL` |
| `scheme_category` | `TEXT` | `NOT NULL` |
| `issuing_authority` | `TEXT` | `NOT NULL` |
| `eligibility_rules` | `JSONB` | `NOT NULL` |
| `benefit_summary` | `TEXT` | `NOT NULL` |
| `benefit_value_estimate` | `TEXT` | `NOT NULL` |
| `required_documents` | `JSONB` | `NOT NULL` |
| `application_url` | `TEXT` | `NOT NULL` |
| `is_active` | `BOOLEAN` | `NOT NULL DEFAULT true` |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**Index:** GIN index on `to_tsvector('english', scheme_name || ' ' || benefit_summary)` for full-text search

**RLS:** Public read (`SELECT TO public`)

**`eligibility_rules` JSONB structure:**
```json
{
  "min_age": 18,
  "max_age": 59,
  "max_annual_income": 100000,
  "allowed_occupations": ["farmer"],
  "allowed_social_categories": ["sc", "st"],
  "required_disability_status": ["physical", "visual"],
  "state_restricted_to": ["Odisha"],
  "gender_restricted_to": "female"
}
```

---

#### `documents`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` |
| `doc_type` | `TEXT` | `NOT NULL REFERENCES document_types(code) ON UPDATE CASCADE` |
| `storage_path` | `TEXT` | `NOT NULL` |
| `verification_status` | `TEXT` | `NOT NULL DEFAULT 'pending' CHECK (IN ('pending','verified','rejected'))` |
| `extracted_data` | `JSONB` | `nullable` |
| `extraction_confidence` | `NUMERIC` | `nullable` |
| `uploaded_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**Constraints:** `UNIQUE(user_id, doc_type)` — one document per type per user

**RLS:** User-scoped CRUD (`auth.uid() = user_id`)

---

#### `eligibility_matches`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` |
| `scheme_id` | `UUID` | `NOT NULL REFERENCES schemes(id) ON DELETE CASCADE` |
| `match_score` | `NUMERIC` | `NOT NULL` |
| `missing_documents` | `JSONB` | `NOT NULL` |
| `priority_rank` | `INTEGER` | `NOT NULL` |
| `matched_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**Constraints:** `UNIQUE(user_id, scheme_id)`

**RLS:** User-scoped CRUD (`auth.uid() = user_id`)

**Auto-notify:** `trg_notify_new_match` trigger inserts a notification row on INSERT.

---

#### `notifications`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` |
| `type` | `TEXT` | `NOT NULL CHECK (IN ('new_match','doc_missing_reminder','scheme_updated'))` |
| `payload` | `JSONB` | `NOT NULL` |
| `read_at` | `TIMESTAMPTZ` | `nullable` |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**RLS:** User-scoped CRUD (`auth.uid() = user_id`)

---

#### `applications`

| Column | Type | Constraints |
|---|---|---|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE` |
| `scheme_id` | `UUID` | `NOT NULL REFERENCES schemes(id) ON DELETE CASCADE` |
| `status` | `TEXT` | `NOT NULL DEFAULT 'matched' CHECK (IN ('matched','drafted','applied','approved','rejected'))` |
| `applied_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |
| `notes` | `TEXT` | `nullable` |

**Constraints:** `UNIQUE(user_id, scheme_id)`

**RLS:** User-scoped CRUD (`auth.uid() = user_id`)

---

### Functions & Triggers

**`handle_new_user_profile()`** — Trigger function on `auth.users` AFTER INSERT. Copies `raw_user_meta_data` into `citizen_profiles`.

**`handle_new_match_notification()`** — Trigger function on `eligibility_matches` AFTER INSERT. Creates a notification with scheme name, score, and rank.

**`search_schemes(query_text TEXT)`** — Full-text search function using GIN index. Returns `SETOF schemes`.

---

## API Reference

### Public Endpoints

#### `GET /api/health`

Liveness probe for Render. Returns:

```json
{
  "status": "ok",
  "service": "yojana-saathi-api"
}
```

---

#### `POST /api/intake`

Anonymous eligibility check. Accepts a full citizen profile, returns matched schemes with missing documents.

**Request body:**
```json
{
  "age": 32,
  "gender": "male",
  "state": "Odisha",
  "district": "Khordha",
  "annual_income": 120000,
  "occupation": "farmer",
  "social_category": "general",
  "disability_status": "none",
  "family_size": 4,
  "has_bpl_card": true,
  "land_owned_acres": 2.5,
  "education_level": "graduate",
  "gov_id_available": ["aadhaar", "ration_card"]
}
```

**Response:**
```json
{
  "request_id": "uuid-string",
  "matches": [
    {
      "scheme_id": "pm-kisan-001",
      "scheme_name": "PM-KISAN Samman Nidhi",
      "category": "agriculture",
      "match_score": 0.92,
      "priority_rank": 1,
      "benefit_summary": "Income support of Rs 6,000 per year...",
      "benefit_value_estimate": "₹6,000/year",
      "missing_documents": ["income_certificate"],
      "application_url": "https://pmkisan.gov.in/"
    }
  ],
  "total_matches": 5,
  "summary": {
    "total_annual_value": "₹3,42,000/year"
  }
}
```

---

#### `GET /api/schemes`

List all active schemes. No auth required.

```json
[
  {
    "id": "uuid",
    "scheme_id": "pm-kisan-001",
    "scheme_name": "PM-KISAN Samman Nidhi",
    "scheme_category": "agriculture",
    "issuing_authority": "Ministry of Agriculture & Farmers Welfare",
    "benefit_summary": "Income support of Rs 6,000 per year...",
    "benefit_value_estimate": "₹6,000/year",
    "required_documents": ["aadhaar", "ration_card"],
    "application_url": "https://pmkisan.gov.in/"
  }
]
```

---

### Authenticated Endpoints

All authenticated endpoints require a `Authorization: Bearer <supabase-jwt>` header.

#### `POST /api/intake/auth`

Same as `/api/intake` but persists results to `eligibility_matches` and triggers notification.

---

#### `GET /api/dashboard`

Returns user's current matches, documents, notifications, and application statuses.

```json
{
  "profile": { "...citizen_profiles row..." },
  "matches": [ "...eligibility_matches with scheme details..." ],
  "documents": [ "...documents rows..." ],
  "notifications": {
    "unread_count": 3,
    "recent": [ "...notifications rows..." ]
  }
}
```

---

#### `POST /api/chat`

Send a message to the LLM assistant.

**Request body:**
```json
{
  "message": "What schemes am I eligible for?"
}
```

**Response:**
```json
{
  "response": "Based on your profile, you are eligible for...",
  "llm_available": true,
  "model_used": "llama-3.3-70b-versatile"
}
```

On LLM failure: `llm_available: false, response: "<template fallback>"`

---

#### Document Endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/documents` | List user's uploaded documents |
| `POST /api/documents/upload` | Upload file (`multipart/form-data` with `file` + `doc_type`) → OCR → store |
| `POST /api/documents/{id}/confirm` | Confirm or reject OCR data (`{"status": "verified"}` or `{"status": "rejected"}`) |

---

#### Notification Endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/notifications` | List notifications (supports `?unread=true` filter) |
| `POST /api/notifications/{id}/read` | Mark notification as read (sets `read_at`) |

---

### Internal Endpoints (Service-to-Service)

Protected by `X-Internal-Secret` header (shared secret between Edge Functions and Backend).

| Endpoint | Purpose |
|---|---|
| `POST /api/internal/match-profile` | Re-evaluate all schemes for a user |
| `POST /api/internal/match-scheme` | Re-evaluate a scheme for all candidate users |
| `POST /api/internal/profile` | Read or upsert a profile |
| `POST /api/admin/refresh-matches` | Full re-match for all users |

**Request body for `/api/internal/match-profile`:**
```json
{
  "user_id": "uuid"
}
```

**Request body for `/api/internal/match-scheme`:**
```json
{
  "scheme_id": "uuid",
  "candidate_user_ids": ["uuid1", "uuid2"]
}
```

---

## Security

### Authentication

- **Supabase Auth** handles user registration, login, session management
- **JWT verification** (HS256 + ES256) with JWKS caching on the backend
- Service-role client bypasses RLS for admin/internal operations
- User-JWT client enforces RLS for user operations

### Row-Level Security (RLS)

Every user-data table has policies scoping access to `auth.uid() = user_id`:

| Table | Policy |
|---|---|
| `citizen_profiles` | SELECT/INSERT/UPDATE/DELETE — own data only |
| `documents` | SELECT/INSERT/UPDATE/DELETE — own data only |
| `eligibility_matches` | SELECT/INSERT/UPDATE/DELETE — own data only |
| `notifications` | SELECT/INSERT/UPDATE/DELETE — own data only |
| `applications` | SELECT/INSERT/UPDATE/DELETE — own data only |
| `document_types` | SELECT — public |
| `schemes` | SELECT — public |

### Input Sanitization

All free-text fields pass through `SanitizerEngine` which:
- Strips HTML tags (`<script>`, `<style>`, all tags)
- Decodes HTML entities
- Strips prompt-injection patterns (`ignore previous instructions`, `system prompt`, etc.)
- Strips SQL-injection patterns (`DROP TABLE`, `UNION SELECT`, etc.)
- Strips control-character flooding
- Collapses whitespace
- Runs iteratively to defeat nested/malformed input

### Rate Limiting

- 20 requests/minute per IP (configurable via `RATE_LIMIT` env var)
- Optional Redis-backed store for distributed rate limiting
- Applied at the middleware level before any processing

### Security Headers

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `X-XSS-Protection` | `1; mode=block` |
| `Strict-Transport-Security` | `max-age=31536000` |

### Edge-Level Protection (Vercel)

The frontend `middleware.ts` blocks on the edge:
- Known scanner user-agents (curl, python-requests, masscan, nikto, sqlmap, postmanruntime, zgrab, nmap) → 403
- Payloads > 10MB → rejected

### CORS

Explicit allowlist via `ALLOWED_ORIGINS` env var. Production startup rejects wildcard (`*`). Includes `*.vercel.app` regex for preview deployments.

### CORS Security

Explicit allowlist via `ALLOWED_ORIGINS` env var. Production startup rejects wildcard (`*`). Includes `*.vercel.app` regex for preview deployments.

---

## Deployment

### Infrastructure Diagram

```
Internet
    │
    ├── Vercel (Frontend)
    │   └── Next.js App Router
    │       └── Rewrites /api/* → Render Backend
    │
    ├── Render (Backend)
    │   └── Docker container
    │       └── FastAPI + Uvicorn
    │           └── Workers: 4
    │
    └── Supabase (Database + Edge)
        ├── PostgreSQL 15
        ├── Auth (JWT, email/password)
        ├── Edge Functions (Deno)
        └── Storage (for document uploads)
```

### Render (Backend)

Configuration: `render.yaml`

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

Docker image: `python:3.12-slim`, multi-stage build, runs as non-root `app` user.

### Vercel (Frontend)

Configuration: `vercel.json`

Build command: `cd frontend && npm run build`
Framework preset: `nextjs`

The `vercel.json` rewrites `/api/*` to the Render backend URL in production.

### Supabase

Migrations are applied in order:

1. `00000000_schema.sql` — tables, indexes, constraints
2. `00000001_rls.sql` — RLS policies
3. `00000002_functions.sql` — functions and triggers
4. `00000003_seed_data.sql` — seed data

Edge Functions deployed via Supabase CLI:
- `on-profile-change` — webhook on `citizen_profiles` table
- `on-scheme-change` — webhook on `schemes` table

---

## Local Development

### Prerequisites

- Python 3.12+
- Node.js 22+
- Docker (optional, for containerized backend)
- Supabase account (free tier)
- Groq API key (free tier — optional, for LLM features)

### 1. Clone & Install

```bash
git clone https://github.com/Yojana-Saathi/Yojana-Saathi.git
cd Yojana-Saathi
```

### 2. Backend Setup

```bash
cd Backend
python -m venv .venv
.venv\Scripts\activate   # Windows
# source .venv/bin/activate   # macOS/Linux

pip install -r requirements.txt

cp .env.example .env
# Edit .env with your Supabase credentials
```

### 3. Frontend Setup

```bash
cd frontend
npm install

cp .env.local.example .env.local
# Edit .env.local with your API URL
```

### 4. Supabase Local (Optional)

```bash
# Install Supabase CLI
supabase start

# Apply migrations
supabase migration up

# Deploy Edge Functions
supabase functions deploy on-profile-change
supabase functions deploy on-scheme-change
```

### 5. Run

```bash
# Terminal 1: Backend
cd Backend
uvicorn main:app --reload --port 8000

# Terminal 2: Frontend
cd frontend
npm run dev
```

### 6. Verify

- Backend: `http://localhost:8000/api/health`
- Frontend: `http://localhost:3000`
- API docs: `http://localhost:8000/docs`

---

## Environment Variables

### Backend (`Backend/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `ENVIRONMENT` | No | `development` | `development` or `production` |
| `DEBUG` | No | `false` | Debug mode |
| `ALLOWED_ORIGINS` | **Yes** | — | Comma-separated CORS origins |
| `RATE_LIMIT` | No | `20/minute` | Per-IP rate limit |
| `REDIS_URL` | No | — | Redis URL for distributed rate limiting |
| `GROQ_API_KEY` | No | — | Groq API key |
| `GROQ_MODEL` | No | `llama-3.3-70b-versatile` | Primary LLM model |
| `GROQ_FALLBACK_MODEL` | No | `llama-3.1-8b-instant` | Fallback model |
| `GROQ_TIMEOUT_SECONDS` | No | `10` | LLM timeout |
| `LLM_ENABLED` | No | `true` | Toggle LLM features |
| `SENTRY_DSN` | No | — | Sentry DSN |
| `LOG_LEVEL` | No | `INFO` | Logging level |
| `LOG_JSON` | No | `true` | JSON format logging |
| `SUPABASE_URL` | **Yes** | — | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes** | — | Service role key |
| `SUPABASE_JWT_SECRET` | **Yes** | — | JWT signing secret |
| `INTERNAL_API_SECRET` | **Yes** | — | Shared secret for Edge Function ↔ Backend calls |
| `OCR_SPACE_API_KEY` | No | — | OCRSpace API key |

### Frontend (`frontend/.env.local`)

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | **Yes** | Backend API base URL (e.g. `http://localhost:8000`) |

---

## Testing

### Backend Tests

```bash
cd Backend
pytest
```

Test files cover:
- `test_intake_agent.py` — profile normalization & validation
- `test_eligibility_agent.py` — rule engine (age, income, occupation, category, disability, state, gender)
- `test_ranking_agent.py` — value tier assignment, combined scoring, tie-breaking
- `test_drafter_agent.py` — template generation, LLM polish
- `test_docgap_agent.py` — document matching logic
- `test_pipeline.py` — end-to-end pipeline integration
- `test_api_integration.py` — HTTP route tests
- `test_supabase_auth_and_documents.py` — auth + upload flow
- `test_profile_upsert_constraint.py` — unique constraint behavior

### Frontend

```bash
cd frontend
npm run lint
npm run build    # type-check + build
```

---

## Contributing

See [CONTRIBUTING.md](/CONTRIBUTING.md) for the full contribution guide.

### Quick Start

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

### Code Style

- **Python**: Follow PEP 8, use type hints
- **TypeScript**: Use strict types, avoid `any`
- **SQL**: Use explicit column lists in INSERT, prefer JOINs over subqueries
- **Commits**: Follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`)

---

## License

This project is licensed under the MIT License — see [LICENSE](/LICENSE) for details.

---

## Additional Resources

| Resource | Link |
|---|---|
| Backend Architecture | [BACKEND.md](/Backend/BACKEND.md) |
| API Documentation | `http://localhost:8000/docs` (Swagger UI) |
| System Architecture Diagram | `/assets/system-architecture.svg` |
| Agent Pipeline Diagram | `/assets/agent-pipeline.svg` |
| Security Policy | [SECURITY.md](/SECURITY.md) |
| Code of Conduct | [CODE_OF_CONDUCT.md](/CODE_OF_CONDUCT.md) |
