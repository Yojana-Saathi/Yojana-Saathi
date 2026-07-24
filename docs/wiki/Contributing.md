<div class="ys-header">
  <div class="ys-particle"></div>
  <div class="ys-particle ys-p2"></div>
  <div class="ys-particle ys-p3"></div>
  <div class="ys-particle ys-p4"></div>
  <div class="ys-header-content">
    <div class="ys-badge">Open Source</div>
    <h1 class="ys-title">Contributing</h1>
    <p class="ys-subtitle">Guidelines, code style, PR process, and development workflow</p>
  </div>
  <div class="ys-wave"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,50 C360,100 720,0 1080,50 C1260,75 1350,60 1440,50 L1440,100 L0,100 Z" fill="rgba(255,255,255,0.06)"></path><path d="M0,60 C360,20 720,80 1080,40 C1260,25 1350,45 1440,60 L1440,100 L0,100 Z" fill="rgba(255,255,255,0.04)"></path></svg></div>
</div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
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
.ys-card{background:linear-gradient(135deg,#f8fafc,#f0f9ff);border:1px solid #e2e8f0;border-radius:12px;padding:1.5rem;margin:1rem 0;transition:transform 0.2s,box-shadow 0.2s}
.ys-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(14,165,233,0.1)}
</style>

We welcome contributions! Please read the [CONTRIBUTING.md](https://github.com/Yojana-Saathi/Yojana-Saathi/blob/main/CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](https://github.com/Yojana-Saathi/Yojana-Saathi/blob/main/CODE_OF_CONDUCT.md) in the repository for the full guide.

## Quick Start

1. **Fork** the repository
2. **Create a feature branch** (`git checkout -b feat/amazing-feature`)
3. **Commit** your changes using [Conventional Commits](https://www.conventionalcommits.org/)
4. **Push** to your fork (`git push origin feat/amazing-feature`)
5. **Open a Pull Request** against the `main` branch

## Code Style

| Language | Standard |
|----------|----------|
| **Python** | PEP 8, type hints required |
| **TypeScript** | Strict mode, no `any` |
| **SQL** | Explicit column lists, JOINs preferred over subqueries |

## Commit Convention

```
feat: add new feature
fix: correct bug
docs: update documentation
refactor: restructure without behavior change
chore: tooling, dependencies, CI
test: add or update tests
```

## Need Help?

- Open an [issue](https://github.com/Yojana-Saathi/Yojana-Saathi/issues)
- Read the [Setup Guide](/Yojana-Saathi/Yojana-Saathi/wiki/Setup) to get the project running locally

---

**Other wiki pages:** [[Home]] • [[Architecture]] • [[Setup]] • [[API-Reference]] • [[Database-Schema]] • [[Security]] • [[Deployment]]
