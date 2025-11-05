import { z } from "zod";

// Task Priority Levels
export const TaskPriority = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
} as const;

export type TaskPriorityType = typeof TaskPriority[keyof typeof TaskPriority];

// Task Categories (extensible on-chain)
export const TaskCategory = {
  PERSONAL: "Personal",
  WORK: "Work",
  HEALTH: "Health",
  FINANCE: "Finance",
  LEARNING: "Learning",
  OTHER: "Other",
} as const;

export type TaskCategoryType = typeof TaskCategory[keyof typeof TaskCategory];

// On-Chain Task Structure (matching Solidity contract)
export interface Task {
  id: bigint;
  owner: `0x${string}`;
  title: string;
  description: string;
  priority: TaskPriorityType;
  category: string;
  dueDate: bigint; // Unix timestamp
  completed: boolean;
  createdAt: bigint; // Unix timestamp
}

// Frontend Task Type (with converted types for easier handling)
export interface TaskDisplay extends Omit<Task, 'id' | 'dueDate' | 'createdAt'> {
  id: string;
  dueDate: Date | null;
  createdAt: Date;
}

// Form schemas for task creation and editing
export const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().max(1000, "Description too long").optional().default(""),
  priority: z.number().min(0).max(2).default(TaskPriority.MEDIUM),
  category: z.string().min(1, "Category is required"),
  dueDate: z.date().nullable().optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long").optional(),
  description: z.string().max(1000, "Description too long").optional(),
  priority: z.number().min(0).max(2).optional(),
  category: z.string().min(1, "Category is required").optional(),
  dueDate: z.date().nullable().optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

// Filter and Sort Types
export type TaskFilter = "all" | "active" | "completed";
export type TaskSort = "date" | "priority" | "title";

// Statistics Type
export interface TaskStatistics {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
  overdue: number;
  byCategory: Record<string, number>;
}

// Smart Contract Configuration
export const CONTRACT_CONFIG = {
  BASE_MAINNET_CHAIN_ID: 8453,
  BASE_SEPOLIA_CHAIN_ID: 84532,
} as const;

// Transaction Status
export type TransactionStatus = "idle" | "pending" | "confirming" | "success" | "error";
