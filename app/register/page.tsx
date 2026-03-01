"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// ── helpers ──────────────────────────────────────────────
function getUsers(): Record<string, { name: string; password: string }> {
  if (typeof window === "undefined") return {};
  const raw = localStorage.getItem("users");
  if (raw) return JSON.parse(raw);
  // seed admin user on first load
  const seed = { admin: { name: "administrator", password: "pass123" } };
  localStorage.setItem("users", JSON.stringify(seed));
  return seed;
}

function saveUsers(users: Record<string, { name: string; password: string }>) {
  localStorage.setItem("users", JSON.stringify(users));
}
// ─────────────────────────────────────────────────────────

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", name: "", password: "" });
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);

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
    const { username, name, password } = form;

    if (!username.trim() || !name.trim() || !password.trim()) {
      setError("Todos los campos son obligatorios.");
      triggerShake();
      return;
    }
    if (username.length < 3) {
      setError("El username debe tener al menos 3 caracteres.");
      triggerShake();
      return;
    }
    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres.");
      triggerShake();
      return;
    }

    const users = getUsers();
    if (users[username.toLowerCase()]) {
      setError("Ese username ya está en uso.");
      triggerShake();
      return;
    }

    users[username.toLowerCase()] = { name, password };
    saveUsers(users);
    setSuccess(true);
    setTimeout(() => router.push("/login"), 1200);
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

        /* background glow orbs */
        .auth-root::before {
          content: '';
          position: absolute;
          top: -120px; left: -120px;
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(217,161,74,0.10) 0%, transparent 70%);
          pointer-events: none;
        }
        .auth-root::after {
          content: '';
          position: absolute;
          bottom: -80px; right: -80px;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(217,161,74,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 400px;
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

        .success-msg {
          font-size: 12px;
          color: #70c48a;
          background: rgba(112,196,138,0.08);
          border: 1px solid rgba(112,196,138,0.18);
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
        }
        .submit-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .submit-btn:active { transform: translateY(0); }

        .auth-footer {
          text-align: center;
          margin-top: 24px;
          font-size: 13px;
          color: rgba(255,255,255,0.28);
        }
        .auth-footer a {
          color: #d9a14a;
          text-decoration: none;
          font-weight: 500;
        }
        .auth-footer a:hover { text-decoration: underline; }

        /* divider line decoration */
        .auth-divider {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin: 28px 0 24px;
        }
      `}</style>

      <div className="auth-root">
        <form
          className={`auth-card${shake ? " shake" : ""}`}
          onSubmit={handleSubmit}
          noValidate
        >
          <p className="auth-eyebrow">Taskboard</p>
          <h1 className="auth-title">Crear cuenta</h1>

          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="ej. johndoe"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="name">Nombre real</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="ej. John Doe"
              autoComplete="name"
              value={form.name}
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
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error-msg">{error}</p>}
          {success && (
            <p className="success-msg">Cuenta creada. Redirigiendo al login…</p>
          )}

          <button className="submit-btn" type="submit" disabled={success}>
            Registrarse
          </button>

          <div className="auth-divider" />
          <p className="auth-footer">
            ¿Ya tienes cuenta? <a href="/login">Iniciar sesión</a>
          </p>
        </form>
      </div>
    </>
  );
}
