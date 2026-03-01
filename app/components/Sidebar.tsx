"use client";

import { useState, useEffect, useCallback } from "react";
import { getUserTasks, getSession } from "@/lib/task";

interface Session {
  username: string;
  name: string;
}

export default function Sidebar({
  activePath = "/dashboard",
}: {
  activePath?: string;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [badges, setBadges] = useState({
    pendiente: 0,
    "en-progreso": 0,
    completada: 0,
  });

  const load = useCallback(() => {
    const s = getSession();
    if (!s) return;
    setSession(s);
    const tasks = getUserTasks(s.username);
    setBadges({
      pendiente: tasks.filter((t) => t.status === "pendiente").length,
      "en-progreso": tasks.filter((t) => t.status === "en-progreso").length,
      completada: tasks.filter((t) => t.status === "completada").length,
    });
  }, []);

  useEffect(() => {
    load();
    // re-sync badges whenever localStorage changes (other tabs or same tab)
    window.addEventListener("storage", load);
    // also poll every 2s to catch same-tab updates
    const interval = setInterval(load, 2000);
    return () => {
      window.removeEventListener("storage", load);
      clearInterval(interval);
    };
  }, [load]);

  const initials = session
    ? session.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "?";

  const NAV_ITEMS = [
    {
      label: "Mis Tareas",
      href: "/dashboard",
      badge: badges.pendiente,
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      ),
    },
    {
      label: "En Progreso",
      href: "/dashboard/progress",
      badge: badges["en-progreso"],
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
    },
    {
      label: "Completadas",
      href: "/dashboard/done",
      badge: badges.completada,
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        .sidebar {
          font-family: 'DM Sans', sans-serif;
          display: flex;
          flex-direction: column;
          width: ${collapsed ? "72px" : "240px"};
          min-height: 100vh;
          background: #0d0d0f;
          border-right: 1px solid rgba(255,255,255,0.06);
          transition: width 0.3s cubic-bezier(0.4,0,0.2,1);
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }

        .sidebar::before {
          content: '';
          position: absolute;
          top: -80px; left: -40px;
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(217,161,74,0.10) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ── HEADER ── */
        .sb-header {
          display: flex;
          align-items: center;
          justify-content: ${collapsed ? "center" : "space-between"};
          padding: ${collapsed ? "18px 0" : "18px 16px"};
          border-bottom: 1px solid rgba(255,255,255,0.06);
          min-height: 60px;
          gap: 8px;
        }

        .sb-logo {
          font-family: 'DM Serif Display', serif;
          font-size: 18px;
          color: #d9a14a;
          text-decoration: none;
          white-space: nowrap;
          opacity: ${collapsed ? "0" : "1"};
          width: ${collapsed ? "0" : "auto"};
          overflow: hidden;
          transition: opacity 0.2s, width 0.3s;
          flex-shrink: 0;
        }

        .sb-collapse-btn {
          background: none;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px;
          width: 26px; height: 26px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: rgba(255,255,255,0.35);
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .sb-collapse-btn:hover {
          border-color: rgba(217,161,74,0.4);
          color: #d9a14a;
        }

        /* ── HOME BUTTON ── */
        .sb-home {
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: ${collapsed ? "center" : "flex-start"};
          padding: ${collapsed ? "12px 0" : "12px 16px"};
          margin: 10px ${collapsed ? "0" : "12px"};
          border-radius: 8px;
          text-decoration: none;
          color: rgba(255,255,255,0.3);
          font-size: 12.5px;
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.18s;
          flex-shrink: 0;
        }
        .sb-home:hover {
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.65);
          border-color: rgba(255,255,255,0.1);
        }
        .sb-home-text {
          white-space: nowrap;
          overflow: hidden;
          opacity: ${collapsed ? "0" : "1"};
          width: ${collapsed ? "0" : "auto"};
          transition: opacity 0.2s, width 0.3s;
        }

        /* ── NAV ── */
        .sb-nav {
          flex: 1;
          padding: 4px 12px 12px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .sb-nav-label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.18);
          padding: 0 8px;
          margin: 8px 0 6px;
          white-space: nowrap;
          overflow: hidden;
          opacity: ${collapsed ? "0" : "1"};
          transition: opacity 0.2s;
        }

        .sb-nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: ${collapsed ? "10px 0" : "10px 12px"};
          justify-content: ${collapsed ? "center" : "flex-start"};
          border-radius: 8px;
          text-decoration: none;
          color: rgba(255,255,255,0.42);
          font-size: 13.5px;
          font-weight: 400;
          transition: all 0.18s;
          position: relative;
          cursor: pointer;
        }
        .sb-nav-item:hover {
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.85);
        }
        .sb-nav-item.active {
          background: rgba(217,161,74,0.1);
          color: #d9a14a;
        }
        .sb-nav-item.active::before {
          content: '';
          position: absolute;
          left: 0; top: 20%; bottom: 20%;
          width: 2.5px;
          background: #d9a14a;
          border-radius: 0 2px 2px 0;
        }

        .sb-nav-icon { flex-shrink: 0; display: flex; align-items: center; }

        .sb-nav-text {
          white-space: nowrap;
          overflow: hidden;
          flex: 1;
          opacity: ${collapsed ? "0" : "1"};
          width: ${collapsed ? "0" : "auto"};
          transition: opacity 0.2s, width 0.3s;
        }

        .sb-badge {
          margin-left: auto;
          background: rgba(217,161,74,0.12);
          color: #d9a14a;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          padding: 1px 7px;
          border-radius: 20px;
          flex-shrink: 0;
          opacity: ${collapsed ? "0" : "1"};
          transition: opacity 0.2s;
          min-width: 22px;
          text-align: center;
        }
        .sb-badge.zero {
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.2);
        }

        /* ── PROFILE ── */
        .sb-profile {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: ${collapsed ? "14px 0" : "14px 16px"};
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: ${collapsed ? "center" : "flex-start"};
          cursor: pointer;
          text-decoration: none;
          transition: background 0.18s;
        }
        .sb-profile:hover { background: rgba(255,255,255,0.03); }

        .sb-avatar {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d9a14a 0%, #8b5e1a 100%);
          display: flex; align-items: center; justify-content: center;
          font-family: 'DM Serif Display', serif;
          font-size: 13px;
          color: #0d0d0f;
          flex-shrink: 0;
          border: 1px solid rgba(217,161,74,0.3);
        }

        .sb-profile-info {
          overflow: hidden;
          opacity: ${collapsed ? "0" : "1"};
          width: ${collapsed ? "0" : "auto"};
          transition: opacity 0.2s, width 0.3s;
          min-width: 0;
        }

        .sb-profile-name {
          font-size: 12.5px;
          font-weight: 500;
          color: rgba(255,255,255,0.8);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sb-profile-sub {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(255,255,255,0.25);
          white-space: nowrap;
        }
      `}</style>

      <aside className="sidebar">
        {/* Header */}
        <div className="sb-header">
          <a href="/" className="sb-logo">
            Taskboard
          </a>
          <button
            className="sb-collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            title="Colapsar"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              {collapsed ? (
                <path d="M9 18l6-6-6-6" />
              ) : (
                <path d="M15 18l-6-6 6-6" />
              )}
            </svg>
          </button>
        </div>

        {/* Home button */}
        <a
          href="/"
          className="sb-home"
          title={collapsed ? "Volver al inicio" : ""}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            style={{ flexShrink: 0 }}
          >
            <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
            <path d="M9 21V12h6v9" />
          </svg>
          <span className="sb-home-text">Volver al inicio</span>
        </a>

        {/* Nav */}
        <nav className="sb-nav">
          <p className="sb-nav-label">Tareas</p>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`sb-nav-item${activePath === item.href ? " active" : ""}`}
              title={collapsed ? item.label : ""}
            >
              <span className="sb-nav-icon">{item.icon}</span>
              <span className="sb-nav-text">{item.label}</span>
              <span className={`sb-badge${item.badge === 0 ? " zero" : ""}`}>
                {item.badge}
              </span>
            </a>
          ))}
        </nav>

        {/* Profile */}
        <a
          href="/dashboard/profile"
          className="sb-profile"
          title={collapsed ? (session?.name ?? "") : ""}
        >
          <div className="sb-avatar">{initials}</div>
          <div className="sb-profile-info">
            <div className="sb-profile-name">
              {session?.name ?? "Cargando…"}
            </div>
            <div className="sb-profile-sub">@{session?.username ?? ""}</div>
          </div>
        </a>
      </aside>
    </>
  );
}
