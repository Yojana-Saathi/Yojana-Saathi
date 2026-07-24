<div class="ys-footer">
  <div class="ys-footer-glow"></div>
  <div class="ys-footer-content">
    <div class="ys-footer-brand">
      <span class="ys-footer-logo">॥ योजना साथी ॥</span>
      <span class="ys-footer-name">Yojana-Saathi</span>
    </div>
    <div class="ys-footer-links">
      <a href="https://github.com/Yojana-Saathi/Yojana-Saathi">GitHub</a>
      <a href="https://github.com/Yojana-Saathi/Yojana-Saathi/blob/main/LICENSE">MIT License</a>
      <a href="https://github.com/Yojana-Saathi/Yojana-Saathi/issues">Report Issue</a>
      <a href="https://github.com/Yojana-Saathi/Yojana-Saathi/security/policy">Security</a>
    </div>
    <div class="ys-footer-copy">© 2026 Yojana-Saathi. Built with FastAPI + Next.js + Supabase.</div>
  </div>
</div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Fraunces:opsz,wght@9..144,500;9..144,700&display=swap');
.ys-footer {
  position: relative;
  background: linear-gradient(135deg, #0f172a, #1e3a5f, #0f172a);
  background-size: 200% 200%;
  animation: ys-footer-shift 10s ease infinite;
  border-radius: 12px;
  margin-top: 2rem;
  overflow: hidden;
  padding: 0;
}
@keyframes ys-footer-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.ys-footer-glow {
  height: 3px;
  background: linear-gradient(90deg, transparent, #0ea5e9, #06b6d4, #0ea5e9, transparent);
  background-size: 200% 100%;
  animation: ys-glow-sweep 4s ease-in-out infinite;
}
@keyframes ys-glow-sweep {
  0% { background-position: -100% 0; }
  100% { background-position: 200% 0; }
}
.ys-footer-content {
  padding: 1.25rem 1.5rem;
  text-align: center;
  position: relative;
  z-index: 2;
}
.ys-footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  margin-bottom: 0.75rem;
}
.ys-footer-logo {
  font-family: 'Fraunces', serif;
  font-size: 1.1rem;
  font-weight: 700;
  background: linear-gradient(135deg, #7dd3fc, #fff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.ys-footer-name {
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  color: rgba(255,255,255,0.4);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.ys-footer-links {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}
.ys-footer-links a {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.6);
  text-decoration: none;
  transition: color 0.2s;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
}
.ys-footer-links a:hover {
  color: #38bdf8;
  background: rgba(56,189,248,0.1);
}
.ys-footer-copy {
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  color: rgba(255,255,255,0.3);
}
</style>
