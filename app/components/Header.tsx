"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Session {
  username: string;
  name: string;
}

export default function Header() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("session");
    if (raw) setSession(JSON.parse(raw));
  }, []);

  function handleLogout() {
    localStorage.removeItem("session");
    setSession(null);
    setMenuOpen(false);
    router.push("/");
  }

  const initials = session
    ? session.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        .hdr {
          font-family: 'DM Sans', sans-serif;
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          height: 60px;
          background: rgba(13,13,15,0.8);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .hdr-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 20px;
          color: #d9a14a;
          text-decoration: none;
          letter-spacing: 0.01em;
          flex-shrink: 0;
        }

        .hdr-nav {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .hdr-link {
          font-size: 13px;
          font-weight: 400;
          color: rgba(255,255,255,0.45);
          text-decoration: none;
          padding: 6px 12px;
          border-radius: 6px;
          transition: color 0.18s, background 0.18s;
          letter-spacing: 0.01em;
        }
        .hdr-link:hover {
          color: rgba(255,255,255,0.85);
          background: rgba(255,255,255,0.05);
        }

        .hdr-btn {
          font-size: 13px;
          font-weight: 500;
          color: #0d0d0f;
          background: linear-gradient(135deg, #d9a14a, #b87820);
          border: none;
          padding: 7px 16px;
          border-radius: 7px;
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.18s, transform 0.15s;
          letter-spacing: 0.02em;
        }
        .hdr-btn:hover { opacity: 0.85; transform: translateY(-1px); }

        .hdr-sep {
          width: 1px;
          height: 18px;
          background: rgba(255,255,255,0.08);
          margin: 0 4px;
        }

        /* ── avatar / dropdown ── */
        .hdr-avatar-wrap {
          position: relative;
        }

        .hdr-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d9a14a, #7a4e10);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Serif Display', serif;
          font-size: 12px;
          color: #0d0d0f;
          cursor: pointer;
          border: 1.5px solid rgba(217,161,74,0.35);
          transition: box-shadow 0.2s;
          user-select: none;
        }
        .hdr-avatar:hover {
          box-shadow: 0 0 0 4px rgba(217,161,74,0.12);
        }

        .hdr-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          min-width: 180px;
          background: #141416;
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.5);
          animation: dropIn 0.18s cubic-bezier(0.4,0,0.2,1) both;
        }

        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hdr-dropdown-header {
          padding: 14px 16px 10px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .hdr-dd-name {
          font-size: 13px;
          font-weight: 500;
          color: rgba(255,255,255,0.8);
          margin-bottom: 2px;
        }
        .hdr-dd-username {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: #d9a14a;
        }

        .hdr-dd-item {
          display: block;
          padding: 10px 16px;
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          cursor: pointer;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.15s, color 0.15s;
        }
        .hdr-dd-item:hover {
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.85);
        }
        .hdr-dd-item.danger {
          color: rgba(224,112,112,0.6);
        }
        .hdr-dd-item.danger:hover {
          background: rgba(224,112,112,0.06);
          color: #e07070;
        }
      `}</style>

      <header className="hdr">
        <a href="/" className="hdr-logo">
          Taskboard
        </a>

        <nav className="hdr-nav">
          <a href="/dashboard" className="hdr-link">
            Dashboard
          </a>

          <div className="hdr-sep" />

          {session ? (
            <div className="hdr-avatar-wrap">
              <div
                className="hdr-avatar"
                onClick={() => setMenuOpen((o) => !o)}
                title={session.name}
              >
                {initials}
              </div>

              {menuOpen && (
                <div className="hdr-dropdown">
                  <div className="hdr-dropdown-header">
                    <div className="hdr-dd-name">{session.name}</div>
                    <div className="hdr-dd-username">@{session.username}</div>
                  </div>
                  <a
                    href={`/profile/${session.username}`}
                    className="hdr-dd-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    Ver perfil
                  </a>
                  <a
                    href="/dashboard"
                    className="hdr-dd-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard
                  </a>
                  <button className="hdr-dd-item danger" onClick={handleLogout}>
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <a href="/login" className="hdr-link">
                Login
              </a>
              <a href="/register" className="hdr-btn">
                Registrarse
              </a>
            </>
          )}
        </nav>
      </header>
    </>
  );
}
