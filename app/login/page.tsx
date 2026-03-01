"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// ── helpers ──────────────────────────────────────────────
function getUsers(): Record<string, { name: string; password: string }> {
  if (typeof window === "undefined") return {};
  const raw = localStorage.getItem("users");
  if (raw) return JSON.parse(raw);
  const seed = { admin: { name: "administrator", password: "pass123" } };
  localStorage.setItem("users", JSON.stringify(seed));
  return seed;
}
// ─────────────────────────────────────────────────────────

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);

  // seed admin on mount
  useEffect(() => {
    getUsers();
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  function triggerShake() {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { username, password } = form;

    if (!username.trim() || !password.trim()) {
      setError("Rellena todos los campos.");
      triggerShake();
      return;
    }

    const users = getUsers();
    const user = users[username.toLowerCase()];

    if (!user || user.password !== password) {
      setError("Usuario o contraseña incorrectos.");
      triggerShake();
      return;
    }

    // save session
    localStorage.setItem(
      "session",
      JSON.stringify({ username: username.toLowerCase(), name: user.name }),
    );

    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 600);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-root {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          background: #0d0d0f;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .auth-root::before {
          content: '';
          position: absolute;
          top: -120px; right: -80px;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(217,161,74,0.10) 0%, transparent 70%);
          pointer-events: none;
        }
        .auth-root::after {
          content: '';
          position: absolute;
          bottom: -80px; left: -80px;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(217,161,74,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 380px;
          padding: 44px 40px 40px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          backdrop-filter: blur(12px);
          animation: fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes shakeX {
          0%,100% { transform: translateX(0); }
          20%     { transform: translateX(-8px); }
          40%     { transform: translateX(8px); }
          60%     { transform: translateX(-5px); }
          80%     { transform: translateX(5px); }
        }

        .auth-card.shake {
          animation: shakeX 0.45s ease both;
        }

        .auth-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #d9a14a;
          margin-bottom: 8px;
        }

        .auth-title {
          font-family: 'DM Serif Display', serif;
          font-size: 30px;
          color: rgba(255,255,255,0.92);
          line-height: 1.1;
          margin-bottom: 32px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 18px;
        }

        .field label {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        .field input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 8px;
          padding: 11px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: rgba(255,255,255,0.85);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          width: 100%;
        }
        .field input::placeholder { color: rgba(255,255,255,0.18); }
        .field input:focus {
          border-color: rgba(217,161,74,0.5);
          box-shadow: 0 0 0 3px rgba(217,161,74,0.08);
        }

        .error-msg {
          font-size: 12px;
          color: #e07070;
          background: rgba(224,112,112,0.08);
          border: 1px solid rgba(224,112,112,0.18);
          border-radius: 6px;
          padding: 9px 12px;
          margin-bottom: 18px;
          animation: fadeUp 0.2s ease both;
        }

        .submit-btn {
          width: 100%;
          padding: 13px;
          background: linear-gradient(135deg, #d9a14a, #b87820);
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #0d0d0f;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: opacity 0.2s, transform 0.15s;
          margin-top: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .submit-btn:hover:not(:disabled) { opacity: 0.88; transform: translateY(-1px); }
        .submit-btn:active:not(:disabled) { transform: translateY(0); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(0,0,0,0.2);
          border-top-color: #0d0d0f;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .auth-divider {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin: 28px 0 24px;
        }

        .auth-footer {
          text-align: center;
          font-size: 13px;
          color: rgba(255,255,255,0.28);
        }
        .auth-footer a {
          color: #d9a14a;
          text-decoration: none;
          font-weight: 500;
        }
        .auth-footer a:hover { text-decoration: underline; }

        .admin-hint {
          margin-top: 20px;
          padding: 10px 12px;
          border: 1px dashed rgba(217,161,74,0.2);
          border-radius: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(217,161,74,0.45);
          line-height: 1.7;
          text-align: center;
        }
      `}</style>

      <div className="auth-root">
        <form
          className={`auth-card${shake ? " shake" : ""}`}
          onSubmit={handleSubmit}
          noValidate
        >
          <p className="auth-eyebrow">Taskboard</p>
          <h1 className="auth-title">Bienvenido</h1>

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="tu username"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner" /> Entrando…
              </>
            ) : (
              "Iniciar sesión"
            )}
          </button>

          <div className="auth-divider" />
          <p className="auth-footer">
            ¿No tienes cuenta? <a href="/register">Registrarse</a>
          </p>

          <div className="admin-hint">demo → admin / pass123</div>
        </form>
      </div>
    </>
  );
}
