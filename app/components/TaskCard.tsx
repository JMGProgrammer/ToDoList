"use client";

import type { Task, TaskStatus } from "@/types/task";
import { updateTask, deleteTask } from "@/lib/task";

interface Props {
  task: Task;
  onRefresh: () => void;
}

const PRIORITY_STYLES: Record<
  string,
  { color: string; bg: string; label: string }
> = {
  baja: { color: "#6db8a0", bg: "rgba(109,184,160,0.1)", label: "Baja" },
  media: { color: "#d9a14a", bg: "rgba(217,161,74,0.1)", label: "Media" },
  alta: { color: "#e07070", bg: "rgba(224,112,112,0.1)", label: "Alta" },
};

const STATUS_NEXT: Record<TaskStatus, { label: string; next: TaskStatus }> = {
  pendiente: { label: "Iniciar", next: "en-progreso" },
  "en-progreso": { label: "Completar", next: "completada" },
  completada: { label: "Reabrir", next: "pendiente" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function deadlineColor(deadline: string, status: TaskStatus) {
  if (status === "completada") return "rgba(255,255,255,0.2)";
  const diff = new Date(deadline).getTime() - Date.now();
  const days = diff / (1000 * 60 * 60 * 24);
  if (days < 0) return "#e07070";
  if (days < 2) return "#d9a14a";
  return "rgba(255,255,255,0.3)";
}

export default function TaskCard({ task, onRefresh }: Props) {
  const p = PRIORITY_STYLES[task.priority];
  const s = STATUS_NEXT[task.status];
  const dlColor = deadlineColor(task.deadline, task.status);
  const isOverdue =
    new Date(task.deadline) < new Date() && task.status !== "completada";

  function handleStatusChange() {
    updateTask(task.id, { status: s.next });
    onRefresh();
  }

  function handleDelete() {
    deleteTask(task.id);
    onRefresh();
  }

  return (
    <>
      <style>{`
        .tc {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: border-color 0.2s, transform 0.2s;
          position: relative;
          overflow: hidden;
        }
        .tc::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: ${p.color};
          border-radius: 12px 0 0 12px;
        }
        .tc:hover {
          border-color: rgba(255,255,255,0.12);
          transform: translateY(-2px);
        }
        .tc-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }
        .tc-title {
          font-family: 'DM Serif Display', serif;
          font-size: 16px;
          color: rgba(255,255,255,0.88);
          line-height: 1.2;
          ${task.status === "completada" ? "text-decoration: line-through; opacity: 0.45;" : ""}
        }
        .tc-priority {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: ${p.color};
          background: ${p.bg};
          padding: 3px 8px;
          border-radius: 20px;
          flex-shrink: 0;
        }
        .tc-desc {
          font-size: 13px;
          color: rgba(255,255,255,0.35);
          line-height: 1.6;
          ${task.status === "completada" ? "opacity: 0.5;" : ""}
        }
        .tc-meta {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .tc-meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(255,255,255,0.22);
        }
        .tc-deadline {
          color: ${dlColor};
          ${isOverdue ? "font-weight: 500;" : ""}
        }
        .tc-actions {
          display: flex;
          gap: 8px;
          margin-top: 4px;
        }
        .tc-btn {
          font-family: 'DM Sans', sans-serif;
          font-size: 11.5px;
          padding: 6px 12px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          transition: opacity 0.18s, transform 0.15s;
          font-weight: 500;
          letter-spacing: 0.01em;
        }
        .tc-btn:hover { opacity: 0.8; transform: translateY(-1px); }
        .tc-btn-primary {
          background: rgba(217,161,74,0.12);
          color: #d9a14a;
          border: 1px solid rgba(217,161,74,0.2);
        }
        .tc-btn-danger {
          background: rgba(224,112,112,0.07);
          color: rgba(224,112,112,0.7);
          border: 1px solid rgba(224,112,112,0.15);
        }
      `}</style>

      <div className="tc">
        <div className="tc-top">
          <span className="tc-title">{task.title}</span>
          <span className="tc-priority">{p.label}</span>
        </div>

        {task.description && <p className="tc-desc">{task.description}</p>}

        <div className="tc-meta">
          {/* deadline */}
          <span className="tc-meta-item tc-deadline">
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            {isOverdue ? "Vencida · " : ""}
            {formatDate(task.deadline)}
          </span>

          {/* created */}
          <span className="tc-meta-item">
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            Creada {formatDate(task.createdAt)}
          </span>
        </div>

        <div className="tc-actions">
          <button
            className="tc-btn tc-btn-primary"
            onClick={handleStatusChange}
          >
            {s.label}
          </button>
          <button className="tc-btn tc-btn-danger" onClick={handleDelete}>
            Eliminar
          </button>
        </div>
      </div>
    </>
  );
}
