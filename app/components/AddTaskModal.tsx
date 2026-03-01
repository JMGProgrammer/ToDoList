"use client";

import { useState } from "react";
import type { Priority } from "@/types/task";
import { addTask, getSession } from "@/lib/task";

interface Props {
  onClose: () => void;
  onAdded: () => void;
}

const PRIORITIES: Priority[] = ["baja", "media", "alta"];
const PRIORITY_LABELS = { baja: "Baja", media: "Media", alta: "Alta" };
const PRIORITY_COLORS = { baja: "#6db8a0", media: "#d9a14a", alta: "#e07070" };

export default function AddTaskModal({ onClose, onAdded }: Props) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "media" as Priority,
  });
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("El título es obligatorio.");
      return;
    }
    if (!form.deadline) {
      setError("La fecha límite es obligatoria.");
      return;
    }

    const session = getSession();
    if (!session) {
      setError("No hay sesión activa.");
      return;
    }

    addTask({
      title: form.title.trim(),
      description: form.description.trim(),
      deadline: form.deadline,
      priority: form.priority,
      status: "pendiente",
      username: session.username,
    });

    onAdded();
    onClose();
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(6px);
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.18s ease both;
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

        .modal {
          font-family: 'DM Sans', sans-serif;
          background: #141416;
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 16px;
          padding: 36px 32px 32px;
          width: 100%;
          max-width: 480px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.6);
          animation: slideUp 0.22s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 28px;
        }
        .modal-title {
          font-family: 'DM Serif Display', serif;
          font-size: 22px;
          color: rgba(255,255,255,0.9);
        }
        .modal-close {
          background: none;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px;
          width: 28px; height: 28px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: rgba(255,255,255,0.35);
          transition: all 0.18s;
          flex-shrink: 0;
        }
        .modal-close:hover { border-color: rgba(255,255,255,0.2); color: rgba(255,255,255,0.7); }

        .mfield {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 16px;
        }
        .mfield label {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
        }
        .mfield input, .mfield textarea {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          padding: 10px 13px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          color: rgba(255,255,255,0.85);
          outline: none;
          width: 100%;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .mfield input:focus, .mfield textarea:focus {
          border-color: rgba(217,161,74,0.45);
          box-shadow: 0 0 0 3px rgba(217,161,74,0.07);
        }
        .mfield input::placeholder, .mfield textarea::placeholder {
          color: rgba(255,255,255,0.15);
        }
        .mfield textarea { resize: vertical; min-height: 80px; }

        /* date input — fix dark mode browser styling */
        .mfield input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.5);
          cursor: pointer;
        }

        .priority-group {
          display: flex;
          gap: 8px;
        }
        .priority-opt {
          flex: 1;
          padding: 8px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          text-align: center;
          transition: all 0.18s;
        }
        .priority-opt:hover { border-color: rgba(255,255,255,0.18); color: rgba(255,255,255,0.6); }
        .priority-opt.selected-baja  { border-color: #6db8a0; color: #6db8a0; background: rgba(109,184,160,0.08); }
        .priority-opt.selected-media { border-color: #d9a14a; color: #d9a14a; background: rgba(217,161,74,0.08); }
        .priority-opt.selected-alta  { border-color: #e07070; color: #e07070; background: rgba(224,112,112,0.08); }

        .modal-error {
          font-size: 12px;
          color: #e07070;
          background: rgba(224,112,112,0.07);
          border: 1px solid rgba(224,112,112,0.15);
          border-radius: 6px;
          padding: 8px 12px;
          margin-bottom: 16px;
        }

        .modal-footer {
          display: flex;
          gap: 10px;
          margin-top: 8px;
        }
        .modal-cancel {
          flex: 1;
          padding: 11px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          color: rgba(255,255,255,0.4);
          cursor: pointer;
          transition: all 0.18s;
        }
        .modal-cancel:hover { color: rgba(255,255,255,0.7); border-color: rgba(255,255,255,0.18); }
        .modal-submit {
          flex: 2;
          padding: 11px;
          background: linear-gradient(135deg, #d9a14a, #b87820);
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #0d0d0f;
          cursor: pointer;
          transition: opacity 0.18s, transform 0.15s;
        }
        .modal-submit:hover { opacity: 0.85; transform: translateY(-1px); }
      `}</style>

      <div
        className="modal-overlay"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="modal">
          <div className="modal-header">
            <h2 className="modal-title">Nueva tarea</h2>
            <button className="modal-close" onClick={onClose}>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mfield">
              <label htmlFor="title">Título</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="¿Qué hay que hacer?"
                value={form.title}
                onChange={handleChange}
              />
            </div>

            <div className="mfield">
              <label htmlFor="description">Descripción</label>
              <textarea
                id="description"
                name="description"
                placeholder="Detalles opcionales…"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            <div className="mfield">
              <label htmlFor="deadline">Fecha límite</label>
              <input
                id="deadline"
                name="deadline"
                type="date"
                value={form.deadline}
                onChange={handleChange}
              />
            </div>

            <div className="mfield">
              <label>Prioridad</label>
              <div className="priority-group">
                {PRIORITIES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`priority-opt${form.priority === p ? ` selected-${p}` : ""}`}
                    onClick={() => setForm((f) => ({ ...f, priority: p }))}
                  >
                    {PRIORITY_LABELS[p]}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="modal-error">{error}</p>}

            <div className="modal-footer">
              <button type="button" className="modal-cancel" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="modal-submit">
                Añadir tarea
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
