export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        .ftr {
          font-family: 'DM Sans', sans-serif;
          border-top: 1px solid rgba(255,255,255,0.05);
          background: #0d0d0f;
          padding: 40px 40px 32px;
        }

        .ftr-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }

        .ftr-brand {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ftr-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 18px;
          color: #d9a14a;
          text-decoration: none;
        }

        .ftr-tagline {
          font-size: 12px;
          color: rgba(255,255,255,0.22);
          max-width: 200px;
          line-height: 1.5;
        }

        .ftr-links {
          display: flex;
          gap: 48px;
          flex-wrap: wrap;
        }

        .ftr-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ftr-col-title {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          margin-bottom: 2px;
        }

        .ftr-link {
          font-size: 12.5px;
          color: rgba(255,255,255,0.35);
          text-decoration: none;
          transition: color 0.18s;
        }
        .ftr-link:hover { color: rgba(255,255,255,0.7); }

        .ftr-bottom {
          max-width: 1100px;
          margin: 32px auto 0;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.04);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .ftr-copy {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(255,255,255,0.15);
          letter-spacing: 0.04em;
        }

        .ftr-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: rgba(217,161,74,0.3);
          display: inline-block;
          vertical-align: middle;
          margin: 0 8px;
        }
      `}</style>

      <footer className="ftr">
        <div className="ftr-inner">
          <div className="ftr-brand">
            <a href="/" className="ftr-logo">
              Taskboard
            </a>
            <p className="ftr-tagline">
              Gestiona tus tareas con claridad y estilo.
            </p>
          </div>

          <div className="ftr-links">
            <div className="ftr-col">
              <span className="ftr-col-title">App</span>
              <a href="/" className="ftr-link">
                Inicio
              </a>
              <a href="/dashboard" className="ftr-link">
                Dashboard
              </a>
              <a href="/register" className="ftr-link">
                Crear cuenta
              </a>
            </div>
            <div className="ftr-col">
              <span className="ftr-col-title">Cuenta</span>
              <a href="/login" className="ftr-link">
                Login
              </a>
              <a href="/register" className="ftr-link">
                Registro
              </a>
            </div>
          </div>
        </div>

        <div className="ftr-bottom">
          <span className="ftr-copy">
            © {new Date().getFullYear()} Taskboard
            <span className="ftr-dot" />
            Proyecto de portfolio
          </span>
          <span className="ftr-copy">Hecho con Next.js</span>
        </div>
      </footer>
    </>
  );
}
