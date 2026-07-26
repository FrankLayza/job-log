// ─── Application Status ───────────────────────────────────────────────
// Mirrors the Prisma enum — keep in sync with prisma/schema.prisma
import * as z from "zod"
export const APPLICATION_STATUSES = [
  "SAVED",
  "APPLIED",
  "SCREENING",
  "INTERVIEWING",
  "OFFER",
  "ACCEPTED",
  "REJECTED",
  "WITHDRAWN",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

// ─── Domain Types ─────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  location: string | null;
  salary: string | null;
  url: string | null;
  notes: string | null;
  appliedAt: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

// ─── API Request / Response Shapes ────────────────────────────────────

export interface CreateJobApplicationInput {
  company: string;
  role: string;
  status?: ApplicationStatus;
  location?: string;
  salary?: string;
  url?: string;
  notes?: string;
  appliedAt?: string;
}

export interface UpdateJobApplicationInput {
  company?: string;
  role?: string;
  status?: ApplicationStatus;
  location?: string | null;
  salary?: string | null;
  url?: string | null;
  notes?: string | null;
  appliedAt?: string;
}


export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}


// zod schemas
export const CreateJobSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  role: z.string().min(1, 'Role is required'),
  status: z.enum(APPLICATION_STATUSES).optional(),
  location: z.string().optional(),
  salary: z.string().optional(),
  url: z.string().optional(),
  notes: z.string().optional(),
  appliedAt: z.string().optional(),
});

export const RegisterSchema = z.object({
  email: z.email(),
  name: z.string().min(1, "Name is required"),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

export const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

export const UpdateJobSchema = CreateJobSchema.partial();

export type CreateJobInput = z.infer<typeof CreateJobSchema>
export type UpdateJobInput = z.infer<typeof UpdateJobSchema>
export type RegisterInput = z.infer<typeof RegisterSchema>
export type LoginInput = z.infer<typeof LoginSchema>