// types/task.ts
export type Priority = "baja" | "media" | "alta";
export type TaskStatus = "pendiente" | "en-progreso" | "completada";

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO date string
  priority: Priority;
  status: TaskStatus;
  createdAt: string; // ISO date string
  username: string; // owner
}
