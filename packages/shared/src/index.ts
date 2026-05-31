// ─── Application Status ───────────────────────────────────────────────
// Mirrors the Prisma enum — keep in sync with prisma/schema.prisma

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

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name?: string;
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
