<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">Security Architecture</div>
    <h1 class="ys-title">Security</h1>
    <p class="ys-subtitle">Authentication, RLS, input sanitization, rate limiting, CORS</p>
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
.ys-table{width:100%;border-collapse:collapse;margin:0.75rem 0;font-size:0.85rem}
.ys-table th{text-align:left;background:#f1f5f9;padding:0.5rem 0.75rem;font-family:'Inter',sans-serif;font-weight:600;color:#0f172a;border-bottom:2px solid #e2e8f0}
.ys-table td{padding:0.5rem 0.75rem;border-bottom:1px solid #f1f5f9;color:#475569;vertical-align:top}
.ys-table td:first-child{font-family:'JetBrains Mono',monospace;font-size:0.8rem}
.ys-table tr:hover td{background:#f8fafc}
.ys-layer{display:flex;gap:0.75rem;flex-wrap:wrap;margin:1rem 0}
.ys-layer-item{flex:1;min-width:160px;background:#0f172a;border-radius:10px;padding:1rem;text-align:center;color:#fff}
.ys-layer-item h4{font-family:'Inter',sans-serif;margin:0 0 0.25rem;font-size:0.85rem;color:#38bdf8}
.ys-layer-item p{margin:0;font-size:0.75rem;color:rgba(255,255,255,0.6)}
</style>

## Defense in Depth

Yojana-Saathi implements **6 layers** of security:

<div class="ys-layer">
  <div class="ys-layer-item"><h4>🛡️ Edge</h4><p>Scanner blocking, payload limits</p></div>
  <div class="ys-layer-item"><h4>🔐 Auth</h4><p>Supabase JWT, JWKS caching</p></div>
  <div class="ys-layer-item"><h4>🔒 RLS</h4><p>Row-Level Security (22 policies)</p></div>
  <div class="ys-layer-item"><h4>🧹 Sanitization</h4><p>HTML, injection, control chars</p></div>
  <div class="ys-layer-item"><h4>⏱️ Rate Limiting</h4><p>20 req/min/IP</p></div>
  <div class="ys-layer-item"><h4>📋 Headers</h4><p>XSS, MIME, clickjack, HSTS</p></div>
</div>

---

## Layer 1: Edge Protection (Vercel Middleware)

The frontend `middleware.ts` runs at the Vercel Edge before any request reaches the application:

**Scanner & bot blocking:** Requests with known malicious user-agent patterns receive an immediate `403`:

```
curl, python-requests, masscan, nikto, sqlmap,
postmanruntime, zgrab, nmap, Go-http-client
```

**Payload size enforcement:** Requests larger than **10MB** are rejected.

**Auth routing:**
- Unauthenticated users accessing `/dashboard`, `/documents`, `/chat`, `/notifications`, `/settings`, `/profile` → redirect to `/login`
- Authenticated users accessing `/login`, `/register` → redirect to `/dashboard`

---

## Layer 2: Authentication

### Supabase Auth

User registration and session management is handled by **Supabase Auth**:

- **Email/password** authentication with built-in session management
- **JWT tokens** issued by Supabase on login
- **Server-side rendering** support via `@supabase/ssr`

### Backend JWT Verification

All authenticated endpoints verify the JWT in `Backend/core/auth.py`:

```
Authorization: Bearer <supabase-jwt>
```

- **Algorithm support:** HS256 + ES256
- **JWKS caching:** Public keys fetched and cached from Supabase
- **Extracted payload:** `user_id` (sub claim) used for all user-scoped operations

### Two Database Clients

| Client | When Used | RLS |
|--------|-----------|-----|
| **Service Role** (`get_service_role_client()`) | Internal/admin endpoints | Bypasses RLS (with `X-Internal-Secret` header) |
| **User JWT Client** (`get_supabase_client(jwt)`) | User-facing endpoints | Enforces RLS (`auth.uid() = user_id`) |

This ensures internal re-matching operations (triggered by Edge Functions) can access all data, while user requests are strictly scoped.

### Internal Secret

Internal endpoints (`/api/internal/*`, `/api/admin/*`) are protected by a shared `X-Internal-Secret` header:

```python
async def verify_internal_secret(request: Request):
    secret = request.headers.get("X-Internal-Secret")
    if secret != config.INTERNAL_API_SECRET:
        raise HTTPException(status_code=403)
```

This secret is shared between Supabase Edge Functions and the FastAPI backend via environment variables.

---

## Layer 3: Row-Level Security

Every user-data table has RLS policies scoping access to the user's own rows:

### Policy Matrix

| Table | Role | Operations |
|-------|------|------------|
| `document_types` | `public` | `SELECT` |
| `schemes` | `public` | `SELECT` |
| `citizen_profiles` | `authenticated` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `documents` | `authenticated` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `eligibility_matches` | `authenticated` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `notifications` | `authenticated` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `applications` | `authenticated` | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |

### Policy Pattern

All user-scoped policies follow the same pattern:

```sql
CREATE POLICY "Users can select their own documents"
    ON public.documents FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own documents"
    ON public.documents FOR INSERT TO authenticated
    WITH CHECK (auth.uid() = user_id);
```

This means:
- User A can never see User B's data, even with a valid JWT
- INSERT/UPDATE/DELETE also check that the `user_id` matches the authenticated user
- Service-role client bypasses all RLS for internal operations

---

## Layer 4: Input Sanitization

All free-text fields pass through `SanitizerEngine` (`Backend/core/sanitization.py`) which applies:

| Protection | Pattern |
|-----------|---------|
| **HTML stripping** | Removes `<script>`, `<style>`, all HTML tags |
| **HTML entity decoding** | Decodes `&#xXX;` and `&xx;` to plain text, then re-strips |
| **Prompt injection** | Patterns like `ignore previous instructions`, `system prompt`, `forget`, `you are now` |
| **SQL injection** | Patterns like `DROP TABLE`, `UNION SELECT`, `--`, `';`, `OR 1=1` |
| **Control characters** | Null bytes, escape sequences, Unicode bidi override characters |
| **Whitespace collapse** | Multiple whitespace → single space |

The sanitizer runs **iteratively** to defeat nested/malformed input (e.g., `<scr<script>ipt>`).

---

## Layer 5: Rate Limiting

Per-IP rate limiting via **SlowAPI** (`Backend/core/security.py`):

| Setting | Default | Configurable |
|---------|---------|-------------|
| **Rate** | 20 requests/minute | `RATE_LIMIT` env var |
| **Backend** | In-memory | Optional Redis via `REDIS_URL` |
| **Scope** | Per-IP | — |

```python
limiter = Limiter(
    key_func=get_remote_address,
    default_limits=["20/minute"],
    storage=MemoryStorage()  # or RedisStorage(url)
)
```

Applied at the middleware level before any processing — unauthenticated requests are rate-limited too.

**429 Response:**
```json
{
  "detail": "Rate limit exceeded: 20 per 1 minute"
}
```

---

## Layer 6: Security Headers

Applied by `SecurityHeadersMiddleware` (`Backend/core/guardrails.py`):

| Header | Value | Purpose |
|--------|-------|---------|
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Prevents clickjacking |
| `X-XSS-Protection` | `1; mode=block` | Enables XSS filter |
| `Strict-Transport-Security` | `max-age=31536000` | Enforces HTTPS for 1 year |

---

## CORS

Explicit allowlist configured via `ALLOWED_ORIGINS` env var:

```python
origins = [
    "http://localhost:3000",
    "https://your-frontend.vercel.app",
    # *.vercel.app regex for preview deployments
]
```

**Production safeguard:** The application validates at startup that `ALLOWED_ORIGINS` does not contain `*`:

```python
if config.ENVIRONMENT == "production" and "*" in config.ALLOWED_ORIGINS:
    raise RuntimeError("Wildcard CORS origin '*' is not allowed in production")
```

---

## Logging & Audit

**Policy:** Log `request_id` + outcome. **Never log citizen PII.**

`Backend/core/logging_config.py` configures `structlog`:

- **Development:** Colorized console output
- **Production:** Structured JSON (via `LOG_JSON=true`)
- **Sentry integration:** Optional via `SENTRY_DSN` env var

---

## Summary

```
 Edge (Vercel)
   ├── Scanner blocking (403)
   ├── Payload limit (10MB)
   └── Auth routing
        │
 Auth (FastAPI)
   ├── JWT verification (HS256 + ES256)
   ├── JWKS caching
   ├── Service-role vs user-jwt clients
   └── Internal secret header
        │
 Database (PostgreSQL)
   ├── RLS: 22 policies
   ├── 5 tables scoped to auth.uid()
   └── Service-role bypass for internal ops
        │
 Application
   ├── Input sanitization (HTML, injections)
   ├── Rate limiting (20/min/IP)
   └── Security headers (XSS, clickjack, HSTS)
```

---

## Related

- 🏗️ **[Architecture](/Yojana-Saathi/Yojana-Saathi/wiki/Architecture)** — System design
- 🗄️ **[Database Schema](/Yojana-Saathi/Yojana-Saathi/wiki/Database-Schema)** — RLS policy details per table
- 📡 **[API Reference](/Yojana-Saathi/Yojana-Saathi/wiki/API-Reference)** — Auth headers per endpoint
