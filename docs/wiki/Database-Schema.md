<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">PostgreSQL</div>
    <h1 class="ys-title">Database Schema</h1>
    <p class="ys-subtitle">7 tables, 18 constraints, 2 indexes, 2 triggers, 3 functions</p>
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
.ys-table{width:100%;border-collapse:collapse;margin:0.75rem 0;font-size:0.85rem}
.ys-table th{text-align:left;background:#f1f5f9;padding:0.5rem 0.75rem;font-family:'Inter',sans-serif;font-weight:600;color:#0f172a;border-bottom:2px solid #e2e8f0}
.ys-table td{padding:0.5rem 0.75rem;border-bottom:1px solid #f1f5f9;color:#475569;vertical-align:top}
.ys-table td:first-child{font-family:'JetBrains Mono',monospace;font-size:0.8rem;white-space:nowrap}
.ys-table tr:hover td{background:#f8fafc}
.ys-card{background:linear-gradient(135deg,#f8fafc,#f0f9ff);border:1px solid #e2e8f0;border-radius:12px;padding:1.5rem;margin:1rem 0;transition:transform 0.2s,box-shadow 0.2s}
.ys-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(14,165,233,0.1)}
.ys-rel{display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:center;margin:1.5rem 0;font-family:'Inter',sans-serif;font-size:0.85rem}
.ys-rel-table{background:#0f172a;color:#fff;padding:0.5rem 1rem;border-radius:6px;font-weight:600}
.ys-rel-arrow{color:#0ea5e9;font-size:1.2rem;font-weight:700;display:flex;align-items:center}
.ys-rel-card{background:#f8fafc;border:1px solid #e2e8f0;padding:0.5rem 1rem;border-radius:6px;color:#475569}
</style>

## Entity-Relationship Diagram

<div class="ys-rel">
  <span class="ys-rel-table">auth.users</span>
  <span class="ys-rel-arrow">┼──</span>
  <span class="ys-rel-card">citizen_profiles (1:1)</span>
  <span class="ys-rel-arrow">├──</span>
  <span class="ys-rel-card">documents (1:N)</span>
  <span class="ys-rel-arrow">├──</span>
  <span class="ys-rel-card">eligibility_matches (1:N)</span>
  <span class="ys-rel-arrow">├──</span>
  <span class="ys-rel-card">notifications (1:N)</span>
  <span class="ys-rel-arrow">└──</span>
  <span class="ys-rel-card">applications (1:N)</span>
</div>

<div class="ys-rel" style="margin-top:0">
  <span class="ys-rel-card">document_types</span>
  <span class="ys-rel-arrow">◄──</span>
  <span class="ys-rel-card">documents.doc_type FK</span>
</div>

<div class="ys-rel" style="margin-top:0">
  <span class="ys-rel-card">schemes</span>
  <span class="ys-rel-arrow">◄──</span>
  <span class="ys-rel-card">eligibility_matches.scheme_id FK</span>
  <span class="ys-rel-arrow">◄──</span>
  <span class="ys-rel-card">applications.scheme_id FK</span>
</div>

---

## Tables

### `document_types` — Lookup

| Column | Type | Constraints |
|--------|------|------------|
| `code` | `TEXT` | `PRIMARY KEY` |
| `label` | `TEXT` | `NOT NULL` |

**Seed values:** aadhaar, income_certificate, caste_certificate, ration_card, domicile_certificate, disability_certificate, land_record, bank_passbook, voter_id, education_marksheet

**RLS:** Public read (`SELECT TO public`)

---

### `citizen_profiles` — User Profiles

| Column | Type | Constraints |
|--------|------|------------|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL → auth.users(id) ON DELETE CASCADE` |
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

**Index:** `idx_citizen_profiles_user_current ON (user_id, is_current)`

**Auto-creation:** `handle_new_user_profile()` trigger on `auth.users` INSERT copies `raw_user_meta_data` into this table.

---

### `schemes` — Welfare Programs

| Column | Type | Constraints |
|--------|------|------------|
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

**Index:** GIN `schemes_fts_idx ON to_tsvector('english', scheme_name || ' ' || benefit_summary)`

**eligibility_rules JSONB structure:**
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

### `documents` — Document Vault

| Column | Type | Constraints |
|--------|------|------------|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL → auth.users(id) ON DELETE CASCADE` |
| `doc_type` | `TEXT` | `NOT NULL → document_types(code) ON UPDATE CASCADE` |
| `storage_path` | `TEXT` | `NOT NULL` |
| `verification_status` | `TEXT` | `NOT NULL DEFAULT 'pending' CHECK (IN ('pending','verified','rejected'))` |
| `extracted_data` | `JSONB` | nullable |
| `extraction_confidence` | `NUMERIC` | nullable |
| `uploaded_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**Constraints:** `UNIQUE(user_id, doc_type)` — one document per type per user

---

### `eligibility_matches` — Scheme Matches

| Column | Type | Constraints |
|--------|------|------------|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL → auth.users(id) ON DELETE CASCADE` |
| `scheme_id` | `UUID` | `NOT NULL → schemes(id) ON DELETE CASCADE` |
| `match_score` | `NUMERIC` | `NOT NULL` |
| `missing_documents` | `JSONB` | `NOT NULL` |
| `priority_rank` | `INTEGER` | `NOT NULL` |
| `matched_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

**Constraints:** `UNIQUE(user_id, scheme_id)`

**Auto-notify:** `trg_notify_new_match` trigger creates a notification on INSERT.

---

### `notifications` — User Notifications

| Column | Type | Constraints |
|--------|------|------------|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL → auth.users(id) ON DELETE CASCADE` |
| `type` | `TEXT` | `NOT NULL CHECK (IN ('new_match','doc_missing_reminder','scheme_updated'))` |
| `payload` | `JSONB` | `NOT NULL` |
| `read_at` | `TIMESTAMPTZ` | nullable |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |

---

### `applications` — Application Workflow

| Column | Type | Constraints |
|--------|------|------------|
| `id` | `UUID` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `user_id` | `UUID` | `NOT NULL → auth.users(id) ON DELETE CASCADE` |
| `scheme_id` | `UUID` | `NOT NULL → schemes(id) ON DELETE CASCADE` |
| `status` | `TEXT` | `NOT NULL DEFAULT 'matched' CHECK (IN ('matched','drafted','applied','approved','rejected'))` |
| `applied_at` | `TIMESTAMPTZ` | `NOT NULL DEFAULT now()` |
| `notes` | `TEXT` | nullable |

**Constraints:** `UNIQUE(user_id, scheme_id)`

---

## Row-Level Security

| Table | Policy | Role |
|-------|--------|------|
| `document_types` | Public SELECT | `public` |
| `schemes` | Public SELECT | `public` |
| `citizen_profiles` | Own SELECT/INSERT/UPDATE/DELETE | `authenticated` |
| `documents` | Own SELECT/INSERT/UPDATE/DELETE | `authenticated` |
| `eligibility_matches` | Own SELECT/INSERT/UPDATE/DELETE | `authenticated` |
| `notifications` | Own SELECT/INSERT/UPDATE/DELETE | `authenticated` |
| `applications` | Own SELECT/INSERT/UPDATE/DELETE | `authenticated` |

All user-scoped policies use `auth.uid() = user_id`.

---

## Functions

### `handle_new_user_profile()`

**Trigger function** — `AFTER INSERT ON auth.users`. Copies `raw_user_meta_data` into `citizen_profiles`.

```sql
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public AS $$
BEGIN
  INSERT INTO public.citizen_profiles (user_id, full_name, ...)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''), ...)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;
```

---

### `handle_new_match_notification()`

**Trigger function** — `AFTER INSERT ON eligibility_matches`. Creates a notification row.

```sql
CREATE OR REPLACE FUNCTION public.handle_new_match_notification()
RETURNS TRIGGER AS $$
DECLARE scheme_name_text TEXT;
BEGIN
  SELECT scheme_name INTO scheme_name_text FROM public.schemes WHERE id = NEW.scheme_id;
  INSERT INTO public.notifications (user_id, type, payload)
  VALUES (NEW.user_id, 'new_match', jsonb_build_object(...));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

### `search_schemes(query_text TEXT)`

Full-text search using the GIN index. Returns `SETOF schemes`.

```sql
CREATE OR REPLACE FUNCTION public.search_schemes(query_text TEXT)
RETURNS SETOF public.schemes AS $$
BEGIN
  RETURN QUERY SELECT * FROM public.schemes
  WHERE to_tsvector('english', scheme_name || ' ' || benefit_summary)
        @@ plainto_tsquery('english', query_text)
    AND is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## Triggers

| Trigger | Event | Function | Purpose |
|---------|-------|----------|---------|
| `on_auth_user_created_profile` | `AFTER INSERT ON auth.users` | `handle_new_user_profile()` | Auto-create profile from signup metadata |
| `trg_notify_new_match` | `AFTER INSERT ON eligibility_matches` | `handle_new_match_notification()` | Notify user of new match |

---

## Migrations

| File | Contents |
|------|----------|
| `00000000_schema.sql` | All 7 `CREATE TABLE` statements, extensions, indexes, constraints |
| `00000001_rls.sql` | `ENABLE ROW LEVEL SECURITY` + 22 `CREATE POLICY` statements |
| `00000002_functions.sql` | 3 functions + 2 trigger definitions |
| `00000003_seed_data.sql` | 10 document types + 20 scheme seed rows |

---

## Related

- 📡 **[API Reference](/Yojana-Saathi/Yojana-Saathi/wiki/API-Reference)** — How the schema maps to API responses
- 🔒 **[Security](/Yojana-Saathi/Yojana-Saathi/wiki/Security)** — RLS policy details
- 🏗️ **[Architecture](/Yojana-Saathi/Yojana-Saathi/wiki/Architecture)** — How schema supports the pipeline
