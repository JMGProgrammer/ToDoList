"use client";

import { useState, useEffect, useCallback } from "react";
import { getUserTasks, getSession } from "@/lib/task";
import type { Task } from "@/types/task";
import TaskCard from "@/app/components/TaskCard";
import AddTaskModal from "@/app/components/AddTaskModal";

export default function EnProgreso() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);

  const load = useCallback(() => {
    const session = getSession();
    if (!session) {
      window.location.href = "/login";
      return;
    }
    setTasks(
      getUserTasks(session.username).filter((t) => t.status === "en-progreso"),
    );
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');
        .ep-root { font-family:'DM Sans',sans-serif; padding:44px 40px; min-height:100vh; background:#0d0d0f; }
        .ep-header { display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:36px; gap:16px; flex-wrap:wrap; }
        .ep-eyebrow { font-family:'DM Mono',monospace; font-size:10px; letter-spacing:0.14em; text-transform:uppercase; color:#d9a14a; margin-bottom:6px; }
        .ep-title { font-family:'DM Serif Display',serif; font-size:30px; color:rgba(255,255,255,0.9); line-height:1; }
        .ep-add-btn { display:flex; align-items:center; gap:7px; padding:10px 20px; background:linear-gradient(135deg,#d9a14a,#b87820); border:none; border-radius:8px; font-family:'DM Sans',sans-serif; font-size:13.5px; font-weight:500; color:#0d0d0f; cursor:pointer; transition:opacity 0.2s,transform 0.15s; white-space:nowrap; }
        .ep-add-btn:hover { opacity:0.85; transform:translateY(-1px); }
        .ep-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:16px; }
        .ep-count { font-family:'DM Mono',monospace; font-size:10px; color:rgba(255,255,255,0.2); margin-bottom:20px; letter-spacing:0.06em; }
        .ep-empty { grid-column:1/-1; text-align:center; padding:80px 0; }
        .ep-empty-icon { width:52px; height:52px; background:rgba(217,161,74,0.07); border:1px solid rgba(217,161,74,0.15); border-radius:14px; display:flex; align-items:center; justify-content:center; margin:0 auto 16px; color:#d9a14a; }
        .ep-empty-title { font-family:'DM Serif Display',serif; font-size:18px; color:rgba(255,255,255,0.5); margin-bottom:6px; }
        .ep-empty-sub { font-size:13px; color:rgba(255,255,255,0.2); }
      `}</style>

      <div className="ep-root">
        <div className="ep-header">
          <div>
            <p className="ep-eyebrow">Dashboard</p>
            <h1 className="ep-title">En Progreso</h1>
          </div>
          <button className="ep-add-btn" onClick={() => setShowModal(true)}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Añadir tarea
          </button>
        </div>

        <p className="ep-count">
          {tasks.length === 0
            ? "Nada en progreso"
            : `${tasks.length} tarea${tasks.length > 1 ? "s" : ""} en curso`}
        </p>

        <div className="ep-grid">
          {tasks.length === 0 ? (
            <div className="ep-empty">
              <div className="ep-empty-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <p className="ep-empty-title">Sin actividad en curso</p>
              <p className="ep-empty-sub">
                Inicia una tarea desde "Mis Tareas" o crea una aquí.
              </p>
            </div>
          ) : (
            tasks.map((t) => <TaskCard key={t.id} task={t} onRefresh={load} />)
          )}
        </div>
      </div>

      {showModal && (
        <AddTaskModal onClose={() => setShowModal(false)} onAdded={load} />
      )}
    </>
  );
}
