"use client";

import { useEffect, useState } from "react";

interface UserData {
  username: string;
  name: string;
  level: number;
  xpCurrent: number;
  xpNext: number;
  bio: string;
  accountAge: string;
}

// In a real app you'd fetch this from a DB.
// For now we build it from localStorage session + a bio stored there.
function getUserData(username: string): UserData | null {
  if (typeof window === "undefined") return null;
  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const u = users[username.toLowerCase()];
  if (!u) return null;

  // pull optional extras or use defaults
  return {
    username: username.toLowerCase(),
    name: u.name,
    level: u.level ?? 1,
    xpCurrent: u.xpCurrent ?? 120,
    xpNext: u.xpNext ?? 1000,
    bio:
      u.bio ??
      "Sin descripción todavía. Edita tu perfil para añadir algo sobre ti.",
    accountAge: u.accountAge ?? "Miembro reciente",
  };
}

export default function ProfileSelfPage() {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("session");
    if (!raw) {
      window.location.href = "/login";
      return;
    }
    const session = JSON.parse(raw);
    setUser(getUserData(session.username));
  }, []);

  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0d0d0f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: 12,
            color: "rgba(255,255,255,0.2)",
          }}
        >
          Cargando…
        </span>
      </div>
    );
  }

  const xpPercent = Math.round((user.xpCurrent / user.xpNext) * 100);
  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .pself-root {
          font-family: 'DM Sans', sans-serif;
          background: #0d0d0f;
          min-height: 100vh;
          color: rgba(255,255,255,0.85);
          padding: 48px 40px;
        }

        .pself-inner {
          max-width: 900px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 48px;
          align-items: start;
        }

        /* ── LEFT ── */
        .pself-left {
          position: sticky;
          top: 48px;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .pself-avatar-wrap {
          position: relative;
          width: 80px;
          height: 80px;
          margin-bottom: 18px;
        }

        .pself-avatar {
          width: 80px; height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d9a14a 0%, #7a4e10 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Serif Display', serif;
          font-size: 26px;
          color: #0d0d0f;
          border: 2px solid rgba(217,161,74,0.35);
          box-shadow: 0 0 0 6px rgba(217,161,74,0.06);
        }

        .pself-username {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: #d9a14a;
          letter-spacing: 0.06em;
          margin-bottom: 4px;
        }

        .pself-name {
          font-family: 'DM Serif Display', serif;
          font-size: 20px;
          color: rgba(255,255,255,0.92);
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .pself-age {
          font-size: 11px;
          color: rgba(255,255,255,0.25);
          margin-bottom: 22px;
        }

        .pself-level-box {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 10px;
          padding: 14px;
        }

        .pself-level-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 10px;
        }

        .pself-level-tag {
          font-family: 'DM Serif Display', serif;
          font-size: 15px;
          color: #d9a14a;
        }

        .pself-xp-num {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(255,255,255,0.25);
        }

        .pself-xp-track {
          height: 5px;
          background: rgba(255,255,255,0.07);
          border-radius: 10px;
          overflow: hidden;
        }

        .pself-xp-fill {
          height: 100%;
          width: ${xpPercent}%;
          background: linear-gradient(90deg, #b87a2a, #f0c060);
          border-radius: 10px;
        }

        .pself-xp-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: rgba(255,255,255,0.18);
          text-align: right;
          margin-top: 5px;
          letter-spacing: 0.06em;
        }

        /* ── RIGHT ── */
        .pself-right {
          padding-top: 4px;
        }

        .pself-section-title {
          font-family: 'DM Serif Display', serif;
          font-size: 17px;
          color: rgba(255,255,255,0.6);
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          margin-bottom: 18px;
        }

        .pself-bio {
          font-size: 14px;
          color: rgba(255,255,255,0.42);
          line-height: 1.75;
          white-space: pre-wrap;
        }

        .pself-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 32px;
        }

        .pself-stat {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          padding: 16px;
          text-align: center;
        }

        .pself-stat-val {
          font-family: 'DM Serif Display', serif;
          font-size: 26px;
          color: #d9a14a;
          margin-bottom: 4px;
        }

        .pself-stat-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
        }

        @media (max-width: 640px) {
          .pself-inner { grid-template-columns: 1fr; }
          .pself-left { position: static; }
          .pself-root { padding: 28px 20px; }
          .pself-stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <div className="pself-root">
        <div className="pself-inner">
          {/* LEFT */}
          <aside className="pself-left">
            <div className="pself-avatar-wrap">
              <div className="pself-avatar">{initials}</div>
            </div>

            <div className="pself-username">@{user.username}</div>
            <div className="pself-name">{user.name}</div>
            <div className="pself-age">{user.accountAge}</div>

            <div className="pself-level-box">
              <div className="pself-level-row">
                <span className="pself-level-tag">Nivel {user.level}</span>
                <span className="pself-xp-num">
                  {user.xpCurrent} / {user.xpNext} XP
                </span>
              </div>
              <div className="pself-xp-track">
                <div className="pself-xp-fill" />
              </div>
              <div className="pself-xp-label">
                {xpPercent}% al siguiente nivel
              </div>
            </div>
          </aside>

          {/* RIGHT */}
          <main className="pself-right">
            <h2 className="pself-section-title">Sobre mí</h2>
            <p className="pself-bio">{user.bio}</p>

            <div className="pself-stats-grid">
              <div className="pself-stat">
                <div className="pself-stat-val">0</div>
                <div className="pself-stat-label">Tareas creadas</div>
              </div>
              <div className="pself-stat">
                <div className="pself-stat-val">0</div>
                <div className="pself-stat-label">Completadas</div>
              </div>
              <div className="pself-stat">
                <div className="pself-stat-val">{user.level}</div>
                <div className="pself-stat-label">Nivel actual</div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
