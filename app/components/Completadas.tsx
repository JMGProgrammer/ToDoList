"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getUserTasks,
  getSession,
  deleteTask,
  saveTasks,
  getTasks,
} from "@/lib/task";
import type { Task } from "@/types/task";
import TaskCard from "@/app/components/TaskCard";

export default function Completadas() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const load = useCallback(() => {
    const session = getSession();
    if (!session) {
      window.location.href = "/login";
      return;
    }
    setTasks(
      getUserTasks(session.username).filter((t) => t.status === "completada"),
    );
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function clearAll() {
    const session = getSession();
    if (!session) return;
    const remaining = getTasks().filter(
      (t) => !(t.username === session.username && t.status === "completada"),
    );
    saveTasks(remaining);
    load();
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');
        .co-root { font-family:'DM Sans',sans-serif; padding:44px 40px; min-height:100vh; background:#0d0d0f; }
        .co-header { display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:36px; gap:16px; flex-wrap:wrap; }
        .co-eyebrow { font-family:'DM Mono',monospace; font-size:10px; letter-spacing:0.14em; text-transform:uppercase; color:#d9a14a; margin-bottom:6px; }
        .co-title { font-family:'DM Serif Display',serif; font-size:30px; color:rgba(255,255,255,0.9); line-height:1; }
        .co-clear-btn { display:flex; align-items:center; gap:7px; padding:10px 20px; background:rgba(224,112,112,0.07); border:1px solid rgba(224,112,112,0.2); border-radius:8px; font-family:'DM Sans',sans-serif; font-size:13px; color:rgba(224,112,112,0.7); cursor:pointer; transition:all 0.18s; white-space:nowrap; }
        .co-clear-btn:hover { background:rgba(224,112,112,0.12); color:#e07070; }
        .co-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:16px; }
        .co-count { font-family:'DM Mono',monospace; font-size:10px; color:rgba(255,255,255,0.2); margin-bottom:20px; letter-spacing:0.06em; }
        .co-empty { grid-column:1/-1; text-align:center; padding:80px 0; }
        .co-empty-icon { width:52px; height:52px; background:rgba(109,184,160,0.07); border:1px solid rgba(109,184,160,0.15); border-radius:14px; display:flex; align-items:center; justify-content:center; margin:0 auto 16px; color:#6db8a0; }
        .co-empty-title { font-family:'DM Serif Display',serif; font-size:18px; color:rgba(255,255,255,0.5); margin-bottom:6px; }
        .co-empty-sub { font-size:13px; color:rgba(255,255,255,0.2); }
      `}</style>

      <div className="co-root">
        <div className="co-header">
          <div>
            <p className="co-eyebrow">Dashboard</p>
            <h1 className="co-title">Completadas</h1>
          </div>
          {tasks.length > 0 && (
            <button className="co-clear-btn" onClick={clearAll}>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14H6L5 6" />
                <path d="M10 11v6M14 11v6" />
                <path d="M9 6V4h6v2" />
              </svg>
              Limpiar historial
            </button>
          )}
        </div>

        <p className="co-count">
          {tasks.length === 0
            ? "Sin completadas aún"
            : `${tasks.length} tarea${tasks.length > 1 ? "s" : ""} completada${tasks.length > 1 ? "s" : ""}`}
        </p>

        <div className="co-grid">
          {tasks.length === 0 ? (
            <div className="co-empty">
              <div className="co-empty-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <p className="co-empty-title">Nada completado aún</p>
              <p className="co-empty-sub">
                Las tareas que termines aparecerán aquí.
              </p>
            </div>
          ) : (
            tasks.map((t) => <TaskCard key={t.id} task={t} onRefresh={load} />)
          )}
        </div>
      </div>
    </>
  );
}
