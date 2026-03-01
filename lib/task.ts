// lib/tasks.ts
import type { Task } from "@/types/task";

export function getTasks(): Task[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem("tasks");
  return raw ? JSON.parse(raw) : [];
}

export function saveTasks(tasks: Task[]) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function getSession(): { username: string; name: string } | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("session");
  return raw ? JSON.parse(raw) : null;
}

export function getUserTasks(username: string): Task[] {
  return getTasks().filter((t) => t.username === username);
}

export function addTask(task: Omit<Task, "id" | "createdAt">): Task {
  const tasks = getTasks();
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  saveTasks([...tasks, newTask]);
  return newTask;
}

export function updateTask(id: string, updates: Partial<Task>) {
  const tasks = getTasks();
  saveTasks(tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)));
}

export function deleteTask(id: string) {
  saveTasks(getTasks().filter((t) => t.id !== id));
}
