"use client";

import { useState, useEffect, useCallback } from "react";
import { getUserTasks, getSession } from "@/lib/task";
import type { Task } from "@/types/task";
import TaskCard from "@/app/components/TaskCard";
import AddTaskModal from "@/app/components/AddTaskModal";

export default function MisTareas() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");

  const load = useCallback(() => {
    const session = getSession();
    if (!session) {
      window.location.href = "/login";
      return;
    }
    setUsername(session.username);
    const all = getUserTasks(session.username);
    setTasks(all.filter((t) => t.status === "pendiente"));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500&display=swap');

        .tp-root {
          font-family: 'DM Sans', sans-serif;
          padding: 44px 40px;
          min-height: 100vh;
          background: #0d0d0f;
        }

        .tp-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 36px;
          gap: 16px;
          flex-wrap: wrap;
        }

        .tp-titles {}
        .tp-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #d9a14a;
          margin-bottom: 6px;
        }
        .tp-title {
          font-family: 'DM Serif Display', serif;
          font-size: 30px;
          color: rgba(255,255,255,0.9);
          line-height: 1;
        }

        .tp-add-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 20px;
          background: linear-gradient(135deg, #d9a14a, #b87820);
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #0d0d0f;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }
        .tp-add-btn:hover { opacity: 0.85; transform: translateY(-1px); }

        .tp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
        }

        .tp-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 80px 0;
        }
        .tp-empty-icon {
          width: 52px; height: 52px;
          background: rgba(217,161,74,0.07);
          border: 1px solid rgba(217,161,74,0.15);
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 16px;
          color: #d9a14a;
        }
        .tp-empty-title {
          font-family: 'DM Serif Display', serif;
          font-size: 18px;
          color: rgba(255,255,255,0.5);
          margin-bottom: 6px;
        }
        .tp-empty-sub {
          font-size: 13px;
          color: rgba(255,255,255,0.2);
        }

        .tp-count {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: rgba(255,255,255,0.2);
          margin-bottom: 20px;
          letter-spacing: 0.06em;
        }
      `}</style>

      <div className="tp-root">
        <div className="tp-header">
          <div className="tp-titles">
            <p className="tp-eyebrow">Dashboard</p>
            <h1 className="tp-title">Mis Tareas</h1>
          </div>
          <button className="tp-add-btn" onClick={() => setShowModal(true)}>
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

        <p className="tp-count">
          {tasks.length === 0
            ? "Sin tareas pendientes"
            : `${tasks.length} tarea${tasks.length > 1 ? "s" : ""} pendiente${tasks.length > 1 ? "s" : ""}`}
        </p>

        <div className="tp-grid">
          {tasks.length === 0 ? (
            <div className="tp-empty">
              <div className="tp-empty-icon">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                </svg>
              </div>
              <p className="tp-empty-title">Todo al día</p>
              <p className="tp-empty-sub">
                No tienes tareas pendientes. ¡Añade una!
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
