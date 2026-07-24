<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">API v1</div>
    <h1 class="ys-title">API Reference</h1>
    <p class="ys-subtitle">18 endpoints across public, authenticated, and internal routes</p>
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
.ys-endpoint{margin:1rem 0;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden}
.ys-endpoint-header{display:flex;align-items:center;gap:0.75rem;padding:0.75rem 1rem;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-family:'JetBrains Mono',monospace;font-size:0.85rem}
.ys-method{display:inline-block;padding:0.2rem 0.6rem;border-radius:4px;font-weight:700;font-size:0.75rem;font-family:'Inter',sans-serif;letter-spacing:0.03em}
.ys-get{background:#dbeafe;color:#1d4ed8}
.ys-post{background:#dcfce7;color:#15803d}
.ys-path{font-weight:500;color:#0f172a}
.ys-auth-badge{font-size:0.7rem;padding:0.15rem 0.5rem;border-radius:4px;margin-left:auto;font-family:'Inter',sans-serif;font-weight:600}
.ys-auth-public{background:#f1f5f9;color:#475569}
.ys-auth-bearer{background:#fef3c7;color:#92400e}
.ys-auth-internal{background:#fce7f3;color:#9d174d}
.ys-endpoint-body{padding:1rem}
.ys-endpoint-body h4{margin:0.75rem 0 0.25rem;font-family:'Inter',sans-serif;color:#0f172a}
.ys-endpoint-body p{margin:0 0 0.5rem;color:#475569;font-size:0.9rem}
.ys-endpoint-body pre{background:#0f172a;color:#e2e8f0;padding:0.75rem 1rem;border-radius:8px;overflow-x:auto;font-family:'JetBrains Mono',monospace;font-size:0.8rem;margin:0.25rem 0}
.ys-table{width:100%;border-collapse:collapse;margin:0.5rem 0;font-size:0.85rem}
.ys-table th{text-align:left;background:#f1f5f9;padding:0.5rem 0.75rem;font-family:'Inter',sans-serif;font-weight:600;color:#0f172a;border-bottom:2px solid #e2e8f0}
.ys-table td{padding:0.5rem 0.75rem;border-bottom:1px solid #f1f5f9;color:#475569}
.ys-table td:first-child{font-family:'JetBrains Mono',monospace;font-size:0.8rem}
</style>

<div class="ys-tip" style="background:#f0f9ff;border:1px solid #38bdf8;border-radius:8px;padding:0.75rem 1rem;margin:1rem 0;font-size:0.9rem;color:#0c4a6e">
<strong>📖 Base URL:</strong> All endpoints are prefixed with <code>/api</code>. Interactive docs at <code>/docs</code> (Swagger UI) when the backend is running.
</div>

---

## Quick Reference

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| `GET` | `/api/health` | Public | Liveness probe |
| `POST` | `/api/intake` | Public | Anonymous eligibility check |
| `POST` | `/api/intake/auth` | Bearer JWT | Authenticated eligibility check |
| `GET` | `/api/draft/{scheme_id}` | Public | Anonymous draft letter |
| `GET` | `/api/draft/user/{scheme_id}` | Bearer JWT | Authenticated draft letter |
| `GET` | `/api/schemes` | Public | List all schemes |
| `GET` | `/api/schemes/{scheme_id}` | Public | Scheme detail |
| `GET` | `/api/stats` | Public | Platform statistics |
| `GET` | `/api/dashboard` | Bearer JWT | User dashboard |
| `GET` | `/api/documents` | Bearer JWT | List user's documents |
| `POST` | `/api/documents/upload` | Bearer JWT | Upload file + OCR |
| `POST` | `/api/documents/{id}/confirm` | Bearer JWT | Confirm OCR data |
| `GET` | `/api/notifications` | Bearer JWT | List notifications |
| `POST` | `/api/notifications/{id}/read` | Bearer JWT | Mark notification read |
| `POST` | `/api/chat` | Bearer JWT | LLM chat |
| `POST` | `/api/internal/match-profile` | Internal | Re-match user |
| `POST` | `/api/internal/match-scheme` | Internal | Re-match scheme |
| `POST` | `/api/admin/refresh-matches` | Internal | Global re-match |

---

## Public Endpoints

### GET /api/health

Liveness probe for Render and monitoring.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/health</span>
    <span class="ys-auth-badge ys-auth-public">Public</span>
  </div>
  <div class="ys-endpoint-body">
  
  **Response:**
  ```json
  {
    "status": "ok",
    "service": "yojana-saathi-api"
  }
  ```
  </div>
</div>

---

### POST /api/intake

Submit a citizen profile for anonymous eligibility checking. Results are cached by `request_id` for 30 minutes.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/intake</span>
    <span class="ys-auth-badge ys-auth-public">Public</span>
  </div>
  <div class="ys-endpoint-body">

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
  "request_id": "a1b2c3d4-...",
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
  </div>
</div>

---

### GET /api/schemes

List all active government schemes.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/schemes</span>
    <span class="ys-auth-badge ys-auth-public">Public</span>
  </div>
  <div class="ys-endpoint-body">

**Response:**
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
  </div>
</div>

---

### GET /api/schemes/{scheme_id}

Single scheme detail.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/schemes/{scheme_id}</span>
    <span class="ys-auth-badge ys-auth-public">Public</span>
  </div>
  <div class="ys-endpoint-body">

**Path parameter:** `scheme_id` — the `scheme_id` field (e.g. `pm-kisan-001`)

**Response:** Single scheme object with all fields including `eligibility_rules` and `required_documents`.
  </div>
</div>

---

### GET /api/draft/{scheme_id}

Generate a draft application letter (anonymous). Requires the `request_id` from a previous `/api/intake` call.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/draft/{scheme_id}?request_id=xxx</span>
    <span class="ys-auth-badge ys-auth-public">Public</span>
  </div>
  <div class="ys-endpoint-body">

**Query parameter:** `request_id` (required) — from `/api/intake` response

**Response:**
```json
{
  "scheme_id": "pm-kisan-001",
  "scheme_name": "PM-KISAN Samman Nidhi",
  "draft_text": "To,\nThe District Agriculture Officer\n\nSubject: Application for PM-KISAN Samman Nidhi...\n\nRespected Sir/Madam,\n\nI, [Name], son/daughter of...",
  "llm_refined": false
}
```
  </div>
</div>

---

### GET /api/stats

Aggregate platform statistics.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/stats</span>
    <span class="ys-auth-badge ys-auth-public">Public</span>
  </div>
  <div class="ys-endpoint-body">

**Response:**
```json
{
  "total_schemes": 20,
  "total_categories": 8,
  "states_covered": 28,
  "max_potential_value": "₹XX,XX,XXX/year"
}
```
  </div>
</div>

---

## Authenticated Endpoints

All require `Authorization: Bearer <supabase-jwt>` header.

### POST /api/intake/auth

Same eligibility pipeline as anonymous, but results are persisted to `eligibility_matches` table and trigger notifications.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/intake/auth</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Request body:** Same as `/api/intake` (without `gov_id_available` — documents are fetched from DB).

**Response:** Same match structure as anonymous, plus persisted match IDs.
  </div>
</div>

---

### GET /api/dashboard

User's personalized dashboard.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/dashboard</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Response:**
```json
{
  "profile": { "...citizen_profiles data..." },
  "matches": [ "...ranked matches with scheme details..." ],
  "documents": [ "...uploaded documents..." ],
  "notifications": {
    "unread_count": 3,
    "recent": [ "...latest notifications..." ]
  }
}
```
  </div>
</div>

---

### GET /api/draft/user/{scheme_id}

Authenticated draft generation (uses logged-in user's profile).

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/draft/user/{scheme_id}</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Response:** Same draft structure as anonymous endpoint.
  </div>
</div>

---

### POST /api/documents/upload

Upload a document file for OCR processing.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/documents/upload</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Request:** `multipart/form-data`
- `file` — the document image/PDF
- `doc_type` — one of: `aadhaar`, `income_certificate`, `caste_certificate`, `ration_card`, `domicile_certificate`, `disability_certificate`, `land_record`, `bank_passbook`, `voter_id`, `education_marksheet`

**Response:**
```json
{
  "id": "document-uuid",
  "doc_type": "aadhaar",
  "verification_status": "pending",
  "extracted_data": {
    "name": "Extracted Name",
    "aadhaar_number": "XXXX XXXX XXXX"
  },
  "extraction_confidence": 0.87,
  "storage_path": "/user_id/doc_type/file.pdf"
}
```
  </div>
</div>

---

### POST /api/documents/{doc_id}/confirm

Confirm or reject OCR-extracted data.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/documents/{doc_id}/confirm</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Request body:**
```json
{
  "status": "verified"
}
```
Or:
```json
{
  "status": "rejected"
}
```
  </div>
</div>

---

### GET /api/documents

List the authenticated user's uploaded documents.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/documents</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Response:** Array of document objects with status, doc_type, confidence, and uploaded_at.
  </div>
</div>

---

### GET /api/notifications

List user notifications. Supports `?unread=true` to filter.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-get">GET</span>
    <span class="ys-path">/api/notifications</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Response:**
```json
[
  {
    "id": "uuid",
    "type": "new_match",
    "payload": {
      "scheme_id": "uuid",
      "scheme_name": "PM-KISAN Samman Nidhi",
      "match_score": 0.92,
      "priority_rank": 1
    },
    "read_at": null,
    "created_at": "2026-07-24T10:00:00Z"
  }
]
```
  </div>
</div>

---

### POST /api/notifications/{id}/read

Mark a notification as read.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/notifications/{id}/read</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

**Response:** `{"status": "ok"}`
  </div>
</div>

---

### POST /api/chat

Send a message to the LLM assistant.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/chat</span>
    <span class="ys-auth-badge ys-auth-bearer">Bearer JWT</span>
  </div>
  <div class="ys-endpoint-body">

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

<div class="ys-tip" style="background:#fef9c3;border:1px solid #facc15;border-radius:8px;padding:0.5rem 0.75rem;margin:0.5rem 0;font-size:0.85rem;color:#713f12">
On LLM failure: <code>llm_available: false</code> with template fallback response.
</div>
  </div>
</div>

---

## Internal Endpoints

Protected by `X-Internal-Secret` header (shared secret between Supabase Edge Functions and Backend).

### POST /api/internal/match-profile

Re-evaluate all schemes for a specific user.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/internal/match-profile</span>
    <span class="ys-auth-badge ys-auth-internal">X-Internal-Secret</span>
  </div>
  <div class="ys-endpoint-body">

**Request body:**
```json
{
  "user_id": "uuid"
}
```

**Response:** Updated match results.
  </div>
</div>

---

### POST /api/internal/match-scheme

Re-evaluate a scheme for a list of candidate users.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/internal/match-scheme</span>
    <span class="ys-auth-badge ys-auth-internal">X-Internal-Secret</span>
  </div>
  <div class="ys-endpoint-body">

**Request body:**
```json
{
  "scheme_id": "uuid",
  "candidate_user_ids": ["uuid1", "uuid2"]
}
```

**Response:** Updated match results for each candidate.
  </div>
</div>

---

### POST /api/admin/refresh-matches

Full re-match for all users.

<div class="ys-endpoint">
  <div class="ys-endpoint-header">
    <span class="ys-method ys-post">POST</span>
    <span class="ys-path">/api/admin/refresh-matches</span>
    <span class="ys-auth-badge ys-auth-internal">X-Internal-Secret</span>
  </div>
  <div class="ys-endpoint-body">

**Response:** `{"status": "ok", "users_processed": N}`
  </div>
</div>

---

## Error Responses

All endpoints return consistent error shapes:

```json
{
  "detail": "Error description",
  "code": "ERROR_CODE"
}
```

| HTTP Status | Common Cause |
|-------------|--------------|
| `400` | Validation error, missing fields |
| `401` | Missing or invalid JWT |
| `403` | RLS policy violation, scanner blocked |
| `422` | Request body validation (Pydantic) |
| `429` | Rate limit exceeded |
| `500` | Internal server error |

---

## Related

- 🏗️ **[Architecture](/Yojana-Saathi/Yojana-Saathi/wiki/Architecture)** — System design
- 🔒 **[Security](/Yojana-Saathi/Yojana-Saathi/wiki/Security)** — Auth & RLS details
- 🗄️ **[Database Schema](/Yojana-Saathi/Yojana-Saathi/wiki/Database-Schema)** — Data models
