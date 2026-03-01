"use client";

// Mock data — reemplaza con tus props/fetch reales
const MOCK_USER = {
  username: "johndoe",
  realName: "John Doe",
  level: 7,
  xpCurrent: 3200,
  xpNext: 5000,
  avatarInitials: "JD",
  accountAge: "Miembro desde Mar 2023",
  bio: "Desarrollador frontend apasionado por los detalles y el diseño de producto. Me gusta mantener mis proyectos bien organizados y mis listas de tareas más aún.",
  reviews: [
    {
      id: 1,
      author: "lauradev",
      authorInitials: "LD",
      date: "12 Feb 2025",
      rating: 5,
      content:
        "Trabajar con John fue una experiencia excelente. Siempre cumple los plazos y su código es limpio y bien documentado. Totalmente recomendado para cualquier proyecto.",
    },
    {
      id: 2,
      author: "miguelcoder",
      authorInitials: "MC",
      date: "3 Ene 2025",
      rating: 4,
      content:
        "Muy buen profesional. Aporta ideas creativas y tiene muy buena comunicación durante todo el proceso. Pequeño punto de mejora: a veces tarda en responder mensajes, pero la calidad del trabajo lo compensa.",
    },
    {
      id: 3,
      author: "saraui",
      authorInitials: "SU",
      date: "18 Nov 2024",
      rating: 5,
      content:
        "De los mejores con los que he colaborado. Tiene un ojo muy fino para el detalle visual y entiende rápido lo que necesitas sin tener que explicarlo dos veces.",
    },
  ],
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill={s <= rating ? "#d9a14a" : "none"}
          stroke={s <= rating ? "#d9a14a" : "rgba(255,255,255,0.2)"}
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}

export default function ProfilePage({ user = MOCK_USER }) {
  const xpPercent = Math.round((user.xpCurrent / user.xpNext) * 100);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .profile-page {
          font-family: 'DM Sans', sans-serif;
          background: #0d0d0f;
          min-height: 100vh;
          color: rgba(255,255,255,0.85);
          padding: 48px 40px;
        }

        .profile-inner {
          max-width: 960px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 40px;
          align-items: start;
        }

        /* ── LEFT COLUMN ── */
        .profile-left {
          display: flex;
          flex-direction: column;
          gap: 0;
          position: sticky;
          top: 48px;
        }

        .avatar-wrap {
          position: relative;
          width: 88px;
          height: 88px;
          margin-bottom: 20px;
        }

        .avatar {
          width: 88px;
          height: 88px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d9a14a 0%, #7a4e10 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Serif Display', serif;
          font-size: 28px;
          color: #0d0d0f;
          border: 2px solid rgba(217,161,74,0.35);
          box-shadow: 0 0 0 6px rgba(217,161,74,0.07);
        }

        .avatar-badge {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 20px;
          height: 20px;
          background: #d9a14a;
          border-radius: 50%;
          border: 2px solid #0d0d0f;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .username {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: #d9a14a;
          letter-spacing: 0.06em;
          margin-bottom: 4px;
        }

        .real-name {
          font-family: 'DM Serif Display', serif;
          font-size: 22px;
          color: rgba(255,255,255,0.92);
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .account-age {
          font-size: 11px;
          color: rgba(255,255,255,0.28);
          letter-spacing: 0.02em;
          margin-bottom: 22px;
        }

        .level-section {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 16px;
          margin-bottom: 22px;
        }

        .level-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 10px;
        }

        .level-tag {
          font-family: 'DM Serif Display', serif;
          font-size: 16px;
          color: #d9a14a;
        }

        .level-xp {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(255,255,255,0.3);
        }

        .xp-bar-track {
          height: 5px;
          background: rgba(255,255,255,0.07);
          border-radius: 10px;
          overflow: hidden;
        }

        .xp-bar-fill {
          height: 100%;
          width: ${xpPercent}%;
          background: linear-gradient(90deg, #b87a2a, #f0c060);
          border-radius: 10px;
          transition: width 1s cubic-bezier(0.4,0,0.2,1);
        }

        .xp-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: rgba(255,255,255,0.2);
          margin-top: 6px;
          letter-spacing: 0.06em;
          text-align: right;
        }

        .bio-section {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
          line-height: 1.65;
          border-left: 2px solid rgba(217,161,74,0.2);
          padding-left: 12px;
        }

        /* ── RIGHT COLUMN ── */
        .profile-right {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .section-title {
          font-family: 'DM Serif Display', serif;
          font-size: 18px;
          color: rgba(255,255,255,0.75);
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .section-count {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(217,161,74,0.6);
          background: rgba(217,161,74,0.08);
          padding: 2px 8px;
          border-radius: 20px;
        }

        .review-card {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          padding: 20px;
          transition: border-color 0.2s;
          position: relative;
          overflow: hidden;
        }

        .review-card::before {
          content: '"';
          position: absolute;
          top: -8px;
          right: 16px;
          font-family: 'DM Serif Display', serif;
          font-size: 80px;
          color: rgba(217,161,74,0.06);
          line-height: 1;
          pointer-events: none;
        }

        .review-card:hover {
          border-color: rgba(217,161,74,0.15);
        }

        .review-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .review-avatar {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: rgba(255,255,255,0.5);
          flex-shrink: 0;
        }

        .review-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .review-author {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: rgba(255,255,255,0.55);
        }

        .review-date {
          font-size: 10px;
          color: rgba(255,255,255,0.2);
        }

        .review-body {
          font-size: 13.5px;
          line-height: 1.7;
          color: rgba(255,255,255,0.5);
        }

        .empty-state {
          text-align: center;
          padding: 48px 0;
          color: rgba(255,255,255,0.2);
          font-size: 13px;
        }

        @media (max-width: 680px) {
          .profile-inner {
            grid-template-columns: 1fr;
          }
          .profile-left {
            position: static;
          }
          .profile-page {
            padding: 28px 20px;
          }
        }
      `}</style>

      <div className="profile-page">
        <div className="profile-inner">
          {/* LEFT — User info */}
          <aside className="profile-left">
            <div className="avatar-wrap">
              <div className="avatar">{user.avatarInitials}</div>
              <div className="avatar-badge">
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 24 24"
                  fill="#0d0d0f"
                  stroke="#0d0d0f"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            </div>

            <div className="username">@{user.username}</div>
            <div className="real-name">{user.realName}</div>
            <div className="account-age">{user.accountAge}</div>

            <div className="level-section">
              <div className="level-header">
                <span className="level-tag">Nivel {user.level}</span>
                <span className="level-xp">
                  {user.xpCurrent} / {user.xpNext} XP
                </span>
              </div>
              <div className="xp-bar-track">
                <div className="xp-bar-fill" />
              </div>
              <div className="xp-label">{xpPercent}% al siguiente nivel</div>
            </div>

            <div className="bio-section">{user.bio}</div>
          </aside>

          {/* RIGHT — Reviews */}
          <main className="profile-right">
            <div>
              <h2 className="section-title">
                Reseñas del perfil
                <span className="section-count">{user.reviews.length}</span>
              </h2>

              {user.reviews.length === 0 ? (
                <div className="empty-state">
                  Aún no hay reseñas para este perfil.
                </div>
              ) : (
                user.reviews.map((r) => (
                  <div
                    className="review-card"
                    key={r.id}
                    style={{ marginBottom: "14px" }}
                  >
                    <div className="review-header">
                      <div className="review-avatar">{r.authorInitials}</div>
                      <div className="review-meta">
                        <span className="review-author">@{r.author}</span>
                        <span className="review-date">{r.date}</span>
                      </div>
                      <StarRating rating={r.rating} />
                    </div>
                    <p className="review-body">{r.content}</p>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
