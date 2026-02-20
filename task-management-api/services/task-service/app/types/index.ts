import { Optional } from "sequelize";
import { Request } from "express";

export interface AuthRequest extends Request {
  userID?: string;
}

export type TaskAttributes = {
  id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  userID: string;
};

export interface TaskCreationAttributes extends Optional<
  TaskAttributes,
  "id" | "name" | "description" | "status" | "priority" | "userID"
> {}

export enum TaskStatus {
  TODO = "todo",
  IN_PROGRESS = "in_progress",
  DONE = "done",
}

export enum TaskPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
}
