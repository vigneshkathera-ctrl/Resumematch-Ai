import { api } from "./api";
export type User = { _id?: string; id?: string; name: string; email: string };
export type Report = {
  _id: string;
  jobTitle: string;
  matchScore: number;
  createdAt?: string;
  matchedSkills?: string[];
  missingKeywords?: string[];
  topActions?: string[];
  sectionFeedback?: Partial<
    Record<"summary" | "skills" | "experience" | "projects", string>
  >;
  improvedBullets?: { original: string; improved: string; reason?: string }[];
};
type AuthResponse = {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
};
type Outcome<T> = { success: boolean; data?: T; message?: string };
export const authService = {
  register: (name: string, email: string, password: string) =>
    api<AuthResponse>("/auth/register", "POST", { name, email, password }),
  login: (email: string, password: string) =>
    api<AuthResponse>("/auth/login", "POST", { email, password }),
  getMe: () => api<AuthResponse>("/auth/me"),
};
export const analysisService = {
  analyze: (body: FormData, progress: (percent: number) => void) =>
    api<Outcome<Report>>("/analyze", "POST", body, progress),
  getAnalyses: () => api<Outcome<Report[]>>("/analyses"),
  getAnalysisById: (id: string) =>
    api<Outcome<Report>>(`/analyses/${encodeURIComponent(id)}`),
  deleteAnalysis: (id: string) =>
    api<Outcome<never>>(`/analyses/${encodeURIComponent(id)}`, "DELETE"),
};
export async function getExample(signal: AbortSignal) {
  const res = await fetch("/api/report-example", { signal });
  if (!res.ok) throw new Error("The example report could not be loaded.");
  const json: Outcome<Report> = await res.json();
  if (!json.success || !json.data)
    throw new Error("The example report is unavailable.");
  return json.data;
}
