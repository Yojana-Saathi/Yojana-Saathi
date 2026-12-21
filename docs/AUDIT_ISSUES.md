# YojanaSaathi — Full-Project Audit Issues

This document tracks the findings from a full-repository audit across **Backend (`Backend/`)**, **Supabase (`supabase/`)**, **Scheme Database (`schemes.json`)**, **Frontend (`Frontend/`)**, and **CI/CD (`.github/workflows/`)**, formatted to match the repository's `.github/ISSUE_TEMPLATE/` conventions.

> **Security Disclosure Note:** Per [`SECURITY.md`](../SECURITY.md) and `.github/ISSUE_TEMPLATE/security_hardening.md`, sensitive vulnerability details should be coordinated privately with maintainers (`@PREMRAJESH`, `@Dvij-Joshi`) rather than disclosed with exploit payloads in public issues.

---

## Issue 1 — `security: Harden authentication, RLS enforcement, Edge Functions, and CORS configuration`

**Template:** `Security Hardening` · **Priority:** `P0 (Critical)` · **Owners:** `@PREMRAJESH`

### Summary
Align Backend authentication, Supabase Row-Level Security (RLS), Edge Function verification, and CORS rules so user-scoped operations enforce least privilege and reject placeholder secrets.

### Area
- [x] Authentication/JWT
- [x] Authorization/RLS
- [x] Document upload/storage
- [x] CORS/rate limiting
- [x] Deployment/secrets

### Findings & Exact Locations
1. **Service-role client used for user-scoped queries (`Backend/core/auth.py:143-147`)**: `get_current_user_client` discards `raw_token` and returns `get_service_role_client()`, bypassing Supabase RLS on authenticated endpoints.
2. **JWKS `kid` fallback & blocking fetch (`Backend/core/auth.py:9-18,72-79`)**: `_decode_token` accepts the first JWKS key when `kid` is omitted (`or kid is None`), caches JWKS without TTL/rotation refresh, and uses synchronous `httpx.get` inside an async dependency.
3. **Internal secret comparison & placeholder defaults (`Backend/core/auth.py:150-157`, `Backend/config.py:62-67`, `Backend/core/supabase_client.py:11`)**: `verify_internal_secret` uses `!=` instead of `hmac.compare_digest` and does not reject `"placeholder_internal_api_secret"`. Non-empty placeholder defaults defeat truthiness checks.
4. **Admin route JWT & metadata check (`Backend/main.py:1148-1163`)**: `/api/admin/schemes` hardcodes `algorithms=["HS256"]`, does not reject `"placeholder_jwt_secret"`, and trusts user-editable `user_metadata.get("is_admin")` plus a hardcoded email.
5. **Unscoped `RequestCache` (`Backend/main.py:604,644-650`)**: `request_id -> CitizenProfile` is not bound to `user_id` when accessed via `GET /api/draft/{scheme_id}`.
6. **CORS wildcard & missing `DELETE` (`Backend/core/security.py:42-44`)**: `allow_origin_regex=r"https://.*\.vercel\.app"` with `allow_credentials=True` is overly broad, and `allow_methods` omits `"DELETE"` (needed by `DELETE /api/user` at `Backend/main.py:432`).
7. **Unauthenticated Supabase Edge Functions (`supabase/functions/on-profile-change/index.ts:3-45`, `supabase/functions/on-scheme-change/index.ts:4-86`)**: Neither `serve()` handler verifies an incoming `Authorization` header/webhook secret; `on-scheme-change` also runs an unbounded `citizen_profiles` query (`lines 50-53`) and neither checks `response.ok` before `.json()`.
8. **Overly permissive table & missing storage RLS (`supabase/migrations/00000001_rls.sql:1-67`)**:
   - `public.documents` (`29-32`) allows client `INSERT`/`UPDATE` to set `verification_status`, `extracted_data`, and `extraction_confidence`.
   - `public.eligibility_matches` (`40-46`), `public.notifications` (`51-55`), and `public.applications` (`62-65`) allow unrestricted client writes to server-managed fields (`match_score`, `type`/`payload`, `status`).
   - No `storage.buckets` or `storage.objects` RLS policies exist for `citizen-documents`.
9. **SQL `SECURITY DEFINER` & metadata casts (`supabase/migrations/00000002_functions.sql:20,24,28-30,43-64,71-80`)**: `handle_new_match_notification()` and `search_schemes()` omit `SET search_path = public`; `handle_new_user_profile()` casts `raw_user_meta_data` values without exception handling.

### Acceptance Criteria
- [ ] `get_current_user_client` uses a user-scoped Supabase client with the caller's JWT.
- [ ] Fail fast at startup in production if any `placeholder_*` secret is still configured; use `hmac.compare_digest` for `X-Internal-Secret`.
- [ ] Require `kid` match in `_decode_token`, add async JWKS fetch with TTL, and scope `RequestCache` entries by `user_id`.
- [ ] Restrict CORS origins to explicit domains and include `DELETE` in `allow_methods`.
- [ ] Verify webhook/JWT authorization in both Edge Functions, bound `citizen_profiles` queries, tighten RLS policies for server-owned columns, add `storage.objects` RLS, and add `SET search_path = public` to `SECURITY DEFINER` functions.

---

## Issue 2 — `data: Clean mojibake encoding, UTF-8 BOM, and 12 broken application_url entries in schemes.json`

**Template:** `Scheme Data Correction` · **Priority:** `P1 (High)` · **Owners:** `@PREMRAJESH`

### Which schemes are affected?
Systemic issue across `Backend/data/schemes.json` (4,702 schemes) and `Frontend/public/schemes.json` (4,702 schemes).

### What's incorrect?
- [x] Benefit amount / value estimate & text encoding (mojibake)
- [x] Application URL (12 broken / non-HTTP links)
- [x] File synchronization & UTF-8 BOM

### Current Values Observed
1. **Mojibake corruption**:
   - `Backend/data/schemes.json`: **3,530** records contain corrupted UTF-8 sequences (`Γé╣`, `â‚¹`, `ΓÇ`, `\ufffd`), e.g. `pm-kisan-001` has `"benefit_value_estimate": "Γé╣6,000/year"`.
   - `Frontend/public/schemes.json`: **3,724** records contain mojibake **and** the file starts with a UTF-8 BOM (`0xFEFF`).
2. **12 invalid `application_url` values** (present in both files):
   - **Chrome extension PDF wrapper URLs (6):** `doci`, `madilu`, `pfmeiiao`, `piatibft`, `tcdapsotcb`, `tipii`
   - **Dead `blob:` URLs (3):** `icare`, `jds`, `pmfmpe`
   - **Local Windows `file:///` paths (2):** `psy`, `pss`
   - **Missing `https://` protocol (1):** `cia` (`www.syad.sikkim.gov.in`)

### Acceptance Criteria
- [ ] Normalize all mojibake characters (`₹`, `–`, `—`, `’`, etc.) in `Backend/data/schemes.json` and remove the UTF-8 BOM from `Frontend/public/schemes.json`.
- [ ] Replace the 12 broken `application_url` values with verified `https://` official portal/PDF URLs.
- [ ] Sync `Backend/data/schemes.json` and `Frontend/public/schemes.json` so both are identical and pass a schema/URL/encoding check.

---

## Issue 3 — `bug(backend): Fix /api/chat AttributeError, OCR DisabilityStatus enum mismatch, guardrails NameError, and upload validation`

**Template:** `Bug report` · **Priority:** `P1 (High)` · **Owners:** `@PREMRAJESH`

### Describe the Bugs
1. **`/api/chat` `AttributeError` & policy mismatch (`Backend/main.py:1250-1252,1272-1279` vs `Backend/models/scheme_models.py:21-29`)**: `POST /api/chat` accesses `rules.max_income` and `rules.gender_restriction`, which do not exist on `EligibilityRules` (`max_annual_income` and `gender_restricted_to`), causing `/api/chat` to raise `AttributeError` whenever a scheme matches. The system prompt also asks the LLM for a `"clear YES/NO verdict"` while omitting occupation, social category, disability, and state rules.
2. **OCR `DisabilityStatus` enum mismatch (`Backend/agents/document_agent.py:125-134` vs `Backend/models/enums.py:67-73`)**: OCR extracts `"locomotor"`, `"mental"`, `"other"`, which are invalid `DisabilityStatus` enum values and raise `ValueError` (HTTP 500) in `refresh_matches` (`Backend/main.py:328`) and `match_profile` (`Backend/main.py:905`).
3. **`PayloadSizeLimitMiddleware` `NameError` & limit mismatch (`Backend/core/guardrails.py:21,36-57` vs `Backend/main.py:679-684`)**: References undefined `HTTP_400_BAD_REQUEST` on non-integer `Content-Length`, enforces a 2 MB limit that contradicts the 10 MB upload limit, and buffers full uploads in memory before size checks.
4. **Upload & `/confirm` validation gaps (`Backend/main.py:687-693,735-736,768-785`)**: `upload_document` does not sanitize `doc_type` or `file.filename` or verify magic bytes/MIME; `POST /api/documents/{doc_id}/confirm` accepts an untyped `dict` allowing `NaN`/`Inf`/negative `annual_income`.
5. **PostgREST filter interpolation (`Backend/main.py:976`)**: `POST /api/internal/match-scheme` interpolates `scheme_id` into `.or_(f"id.eq.{scheme_id},scheme_id.eq.{scheme_id}")`.
6. **Sync I/O in async routes & minor bugs**:
   - Synchronous `httpx.Client` / Supabase calls in async routes (`Backend/main.py:372-383,522-554,698`, `Backend/agents/document_agent.py:42-43`, `Backend/agents/docgap_agent.py:18-26`).
   - `DELETE /api/user` (`Backend/main.py:432-454`) leaves files in `citizen-documents` Storage.
   - `GET /api/notifications` (`Backend/main.py:1098-1102`) lacks `page >= 1` and max `limit` bounds.
   - `/api/health` (`Backend/main.py:1345-1357`) pings a hardcoded unrelated Supabase URL.
   - `SanitizerEngine` (`Backend/core/guardrails.py:24-31,91-113`) does not validate `body.history` roles/content; `normalize_profile` (`Backend/agents/intake_agent.py:39-44`) raises `ValueError` caught as 500 instead of 422; `missing_documents_for_scheme` (`Backend/agents/docgap_agent.py:45`) drops non-`GOV_ID_KEYS` requirements; `Occupation`/`EducationLevel` (`Backend/models/enums.py:55-58,104-106`) silently coerce invalid values.

### Acceptance Criteria
- [ ] Update `/api/chat` to use `rules.max_annual_income` / `rules.gender_restricted_to` and remove LLM YES/NO eligibility verdicts.
- [ ] Map OCR disability extractions to valid `DisabilityStatus` enum values and validate `/confirm` with a Pydantic model.
- [ ] Fix `HTTP_400_BAD_REQUEST` import, align upload size/MIME/filename/magic-byte validation, and guard `page`/`limit` bounds.
- [ ] Remove hardcoded unrelated Supabase healthcheck URL and clean up storage objects in `DELETE /api/user`.

---

## Issue 4 — `perf(frontend): Eliminate 4,702-scheme client waterfalls and reduce root bundle size`

**Template:** `Bug report` · **Priority:** `P1 (High)` · **Owners:** `@Dvij-Joshi`

### Describe the Performance Issues
Audited against `vercel-react-best-practices`:
1. **Sequential 4,702-row client fetch (`Frontend/lib/api.ts:201-225`)**: `fetchAllSchemes()` fetches all ~4,702 rows sequentially in a `for` loop.
2. **Over-fetching on detail & landing views**:
   - `Frontend/app/(public)/schemes/[id]/page.tsx:33-41`: Downloads all 4,702 rows on the client just to `.find()` one scheme by ID.
   - `Frontend/components/landing/category-bento.tsx:227-240` & `Frontend/components/landing/state-coverage.tsx:86-112`: Both fetch all 4,702 schemes on the client just to compute category/state counts.
3. **Sequential notification updates (`Frontend/app/(app)/notifications/page.tsx:81-87`)**: `markAllRead()` awaits `markNotificationRead()` inside a `for` loop instead of `Promise.all` or a batch endpoint.
4. **Root layout bundle bloat (`Frontend/app/layout.tsx:5-6,54-56`)**: `LenisProvider` and `PageTransition` pull `lenis`, `gsap`, and `ScrollTrigger` into the initial root bundle of every route; `register/page.tsx:4`, `get-involved/page.tsx:4`, and `support/page.tsx:4` import `gsap` eagerly instead of dynamically.
5. **Full-page reload on dashboard card click (`Frontend/app/(app)/dashboard/page.tsx:307`)**: Uses `window.location.href` instead of Next.js `<Link>` / `router.push`.

### Acceptance Criteria
- [ ] Fetch single scheme by ID on `/schemes/[id]` instead of loading all 4,702 rows.
- [ ] Precompute or serve lightweight category/state counts for `CategoryBento` and `StateCoverage`.
- [ ] Parallelize `markAllRead()` with `Promise.all`, lazy-load `LenisProvider` on landing routes only, and use `<Link>` on dashboard stat cards.

---

## Issue 5 — `bug(frontend): Fix open redirect, PostgREST escaping, broken links, dead controls, and accessibility gaps`

**Template:** `Bug report` · **Priority:** `P1 (High)` · **Owners:** `@Dvij-Joshi`

### Describe the Bugs & Guideline Violations
Audited against `web-design-guidelines` and security best practices:
1. **Open redirect on login (`Frontend/app/(auth)/login/page.tsx:20-23`, `Frontend/contexts/AuthContext.tsx:148-154`)**: `redirect` query param is passed to `window.location.href` without validating that it is a same-origin relative path (must start with `/` and not `//`).
2. **PostgREST filter escaping & unsafe URLs**:
   - `Frontend/lib/api.ts:190`: `searchSchemes` interpolates raw `query` into `.or(...)`.
   - `Frontend/components/ui/formatted-message.tsx:101-106`, `Frontend/app/(app)/dashboard/page.tsx:466-469`, `Frontend/app/(public)/schemes/[id]/page.tsx:215-217`, `Frontend/app/test-agents/page.tsx:591-593`: Render external `application_url` links without validating `http:`/`https:`.
3. **Middleware header conflict & public `/test-agents` (`Frontend/middleware.ts:4-11,119,122-125`)**: `/test-agents` is not in `protectedRoutes` (`test-agents/page.tsx:221` also instantiates a separate `createBrowserClient`); `middleware.ts` sets `X-Frame-Options: DENY` (conflicting with `Content-Security-Policy: frame-ancestors` in `vercel.json`/`next.config.ts`) and skips security headers on public routes.
4. **Broken link & non-functional UI**:
   - `Frontend/components/dashboard/scheme-card.tsx:73,78,83,87`: Links to non-existent `/scheme-details/...` instead of `/schemes/[id]`.
   - `Frontend/app/(app)/dashboard/page.tsx:474-477`: `"Mark as Applied"` button has no `onClick` handler.
   - `Frontend/components/dashboard/document-checklist.tsx:62-64`: `"Upload"` button has no `onClick` handler.
   - `Frontend/app/(app)/settings/page.tsx:14-46,113-120`: `settings.language` conflicts with `AccessibilityContext` (`ys_lang`), and notification/quiet-hour settings are local-only.
   - `Frontend/app/(app)/documents/page.tsx:585`: Typo `"Yolanda-Saathi"`.
   - `Frontend/app/(app)/notifications/page.tsx:89-99`: `toggleRead` `useCallback` has stale `data` closure; `dashboard/page.tsx:114-123` and `notifications/page.tsx:56-61` swallow errors silently; `register/page.tsx:101-103` has an uncleaned `setTimeout`.
5. **Accessibility (`web-design-guidelines`)**:
   - Clickable `<div>`s instead of `<button>`/`<Link>` (`dashboard/page.tsx:303-312`, `notifications/page.tsx:157-166`).
   - Nested `<button role="switch">` inside `<label>` (`settings/page.tsx:48-68`).
   - Unlinked `<label>`/`<select>` controls (`input.tsx:17-25`, `register/page.tsx:177-245`, `profile/page.tsx:173-259`, `documents/page.tsx:539-578`).
   - Custom modals missing `role="dialog"`, `aria-modal="true"`, and `Escape` dismissal (`documents/page.tsx:500`, `settings/page.tsx:450-624`).
   - Missing `app/not-found.tsx` and route-group `error.tsx` boundaries.
6. **Dead/unused files**: `hero-panel.tsx`, `demo-widget.tsx`, `document-checklist.tsx`, `scheme-card.tsx`, `status-tracker.tsx`, `confidence-badge.tsx`, `filterSchemes`/`searchSchemes` in `lib/api.ts`, `copiedIndex`/`handleCopy` in `chat/page.tsx:48,99-103`, and 7 unpersisted fields in `profile/page.tsx:24-31`.

### Acceptance Criteria
- [ ] Sanitize `redirect` targets to relative same-origin paths; validate `http:`/`https:` on external links; align `middleware.ts` headers and protect `/test-agents`.
- [ ] Wire or remove non-functional buttons, fix `"Yolanda-Saathi"` typo, fix stale `toggleRead` closure, and remove dead components.
- [ ] Fix all clickable `<div>`s, nested switch labels, unlinked form controls, and modal ARIA/Escape support.

---

## Issue 6 — `ci: Harden GitHub Actions permissions, pin action SHAs, and validate supabase/ and frontend/`

**Template:** `Security Hardening` · **Priority:** `P2 (Medium)` · **Owners:** `@PREMRAJESH`, `@Dvij-Joshi`

### Summary
Update `.github/workflows/backend-ci.yml` (and add frontend/database checks) to follow least-privilege CI practices and catch regressions across all directories.

### Findings
- `.github/workflows/backend-ci.yml:1-14`: Missing top-level `permissions: contents: read`; `paths:` excludes `supabase/` and `frontend/`.
- `.github/workflows/backend-ci.yml:21,24,45,48`: Third-party actions (`actions/checkout@v4`, `actions/setup-python@v5`) use mutable major tags instead of pinned commit SHAs.
- `supabase/migrations/00000000_schema.sql:35-36,47,68-76,79-86,89-97`: Missing indexes on `notifications(user_id)`, `citizen_profiles(state, annual_income, occupation)`, `eligibility_matches(scheme_id)`, and `applications(scheme_id)`, plus missing `updated_at` trigger on `schemes`.

### Acceptance Criteria
- [ ] Add `permissions: contents: read` and pin GitHub Actions to full commit SHAs.
- [ ] Add CI jobs for `Frontend` (`npx tsc --noEmit`, `npm run build`) and `schemes.json` integrity validation (no BOM, no mojibake, valid `https://` URLs).
- [ ] Add a migration adding the missing `supabase` indexes and `schemes.updated_at` trigger.
