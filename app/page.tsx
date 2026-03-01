import Header from "./components/Header";
import Footer from "./components/Footer";

const FEATURES = [
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    title: "Tareas organizadas",
    desc: "Crea, gestiona y completa tareas en un espacio limpio y sin distracciones. Todo en su lugar.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Seguimiento en tiempo real",
    desc: "Visualiza el estado de cada tarea al instante. Sabe exactamente qué está en progreso y qué ya acabó.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Perfiles con nivel",
    desc: "Cada cuenta evoluciona. Acumula experiencia con el tiempo y sube de nivel — tu historial cuenta.",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Reseñas de comunidad",
    desc: "Otros usuarios pueden dejar valoraciones en tu perfil. Tu reputación habla por sí sola.",
  },
];

export default function HomePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #0d0d0f;
          color: rgba(255,255,255,0.85);
        }

        .home {
          font-family: 'DM Sans', sans-serif;
          background: #0d0d0f;
          min-height: 100vh;
        }

        /* ── HERO ── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 120px 24px 80px;
          overflow: hidden;
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .hero-orb-1 {
          top: -160px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(217,161,74,0.13) 0%, transparent 65%);
        }
        .hero-orb-2 {
          bottom: -100px; left: -100px;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(217,161,74,0.07) 0%, transparent 65%);
        }
        .hero-orb-3 {
          bottom: -60px; right: -60px;
          width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(217,161,74,0.06) 0%, transparent 65%);
        }

        /* noise grain */
        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          opacity: 0.4;
          pointer-events: none;
        }

        .hero-eyebrow {
          position: relative;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #d9a14a;
          margin-bottom: 22px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          animation: fadeUp 0.6s 0.1s cubic-bezier(0.4,0,0.2,1) both;
        }
        .hero-eyebrow::before, .hero-eyebrow::after {
          content: '';
          width: 28px; height: 1px;
          background: rgba(217,161,74,0.35);
        }

        .hero-title {
          position: relative;
          font-family: 'DM Serif Display', serif;
          font-size: clamp(44px, 8vw, 88px);
          line-height: 1.0;
          color: rgba(255,255,255,0.95);
          margin-bottom: 24px;
          max-width: 820px;
          animation: fadeUp 0.6s 0.2s cubic-bezier(0.4,0,0.2,1) both;
        }

        .hero-title em {
          font-style: italic;
          color: #d9a14a;
        }

        .hero-sub {
          position: relative;
          font-size: clamp(15px, 2vw, 18px);
          color: rgba(255,255,255,0.38);
          max-width: 480px;
          line-height: 1.7;
          margin-bottom: 44px;
          font-weight: 300;
          animation: fadeUp 0.6s 0.3s cubic-bezier(0.4,0,0.2,1) both;
        }

        .hero-ctas {
          position: relative;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
          animation: fadeUp 0.6s 0.4s cubic-bezier(0.4,0,0.2,1) both;
        }

        .cta-primary {
          padding: 14px 32px;
          background: linear-gradient(135deg, #d9a14a, #b87820);
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #0d0d0f;
          text-decoration: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          letter-spacing: 0.02em;
        }
        .cta-primary:hover { opacity: 0.85; transform: translateY(-2px); }

        .cta-secondary {
          padding: 14px 32px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, transform 0.15s;
          letter-spacing: 0.01em;
        }
        .cta-secondary:hover {
          border-color: rgba(255,255,255,0.2);
          color: rgba(255,255,255,0.8);
          transform: translateY(-2px);
        }

        /* scroll hint */
        .hero-scroll {
          position: absolute;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          animation: fadeUp 0.6s 0.8s both, bobble 2s 1.4s ease-in-out infinite;
        }
        .hero-scroll span {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: rgba(255,255,255,0.15);
          text-transform: uppercase;
        }
        .hero-scroll-line {
          width: 1px; height: 32px;
          background: linear-gradient(to bottom, rgba(217,161,74,0.4), transparent);
        }

        @keyframes bobble {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50%      { transform: translateX(-50%) translateY(6px); }
        }

        /* ── FEATURES ── */
        .features {
          max-width: 1100px;
          margin: 0 auto;
          padding: 100px 40px 120px;
        }

        .features-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .features-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #d9a14a;
          margin-bottom: 14px;
        }

        .features-title {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(28px, 4vw, 42px);
          color: rgba(255,255,255,0.88);
          line-height: 1.15;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }

        .feature-card {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 28px 24px;
          transition: border-color 0.2s, transform 0.2s;
          position: relative;
          overflow: hidden;
        }
        .feature-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(217,161,74,0.25), transparent);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .feature-card:hover {
          border-color: rgba(217,161,74,0.18);
          transform: translateY(-3px);
        }
        .feature-card:hover::before { opacity: 1; }

        .feature-icon {
          width: 42px; height: 42px;
          background: rgba(217,161,74,0.08);
          border: 1px solid rgba(217,161,74,0.15);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #d9a14a;
          margin-bottom: 18px;
        }

        .feature-title {
          font-family: 'DM Serif Display', serif;
          font-size: 18px;
          color: rgba(255,255,255,0.85);
          margin-bottom: 10px;
        }

        .feature-desc {
          font-size: 13.5px;
          color: rgba(255,255,255,0.35);
          line-height: 1.7;
        }

        /* ── CTA BAND ── */
        .cta-band {
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(217,161,74,0.04);
          padding: 80px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .cta-band::before {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(217,161,74,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-band-title {
          position: relative;
          font-family: 'DM Serif Display', serif;
          font-size: clamp(26px, 4vw, 40px);
          color: rgba(255,255,255,0.9);
          margin-bottom: 12px;
        }

        .cta-band-sub {
          position: relative;
          font-size: 14px;
          color: rgba(255,255,255,0.3);
          margin-bottom: 32px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 600px) {
          .hero { padding: 100px 20px 80px; }
          .features { padding: 60px 20px 80px; }
          .cta-band { padding: 60px 20px; }
        }
      `}</style>

      <div className="home">
        <Header />

        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />

          <p className="hero-eyebrow">Productividad sin excusas</p>
          <h1 className="hero-title">
            Tu lista de tareas,
            <br />
            <em>finalmente</em> bajo control
          </h1>
          <p className="hero-sub">
            Taskboard es un espacio limpio para organizar lo que tienes que
            hacer, seguir tu progreso y construir hábitos reales.
          </p>
          <div className="hero-ctas">
            <a href="/register" className="cta-primary">
              Empezar gratis
            </a>
            <a href="/login" className="cta-secondary">
              Ya tengo cuenta
            </a>
          </div>

          <div className="hero-scroll">
            <span>Scroll</span>
            <div className="hero-scroll-line" />
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="features">
          <div className="features-header">
            <p className="features-eyebrow">¿Qué incluye?</p>
            <h2 className="features-title">
              Todo lo que necesitas,
              <br />
              nada que no necesitas
            </h2>
          </div>

          <div className="features-grid">
            {FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BAND ── */}
        <section className="cta-band">
          <h2 className="cta-band-title">¿Listo para empezar?</h2>
          <p className="cta-band-sub">
            Crea tu cuenta en segundos. Sin tarjeta, sin complicaciones.
          </p>
          <a href="/register" className="cta-primary">
            Crear cuenta gratis
          </a>
        </section>

        <Footer />
      </div>
    </>
  );
}
