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
const sampleReport: Report = {
  _id: "sample-report",
  jobTitle: "Senior Full Stack Engineer",
  matchScore: 82,
  matchedSkills: [
    "React",
    "TypeScript",
    "Node.js",
    "REST APIs",
    "PostgreSQL",
    "Git",
  ],
  missingKeywords: ["Docker", "CI/CD", "Automated Testing"],
  topActions: [
    "Add concrete Docker and CI/CD pipeline examples to your most recent engineering role.",
    "Quantify test coverage or automated testing impact in at least two experience bullets.",
    "Surface PostgreSQL query optimization or schema design work in your summary or projects.",
  ],
  sectionFeedback: {
    summary:
      "Clear full-stack positioning. Mention TypeScript, API ownership, and delivery reliability in the opening sentence to mirror the posting.",
    skills:
      "Core frontend and backend technologies align well. Group infrastructure and testing tools clearly once you add accurate hands-on keywords.",
    experience:
      "Recent roles show strong feature delivery. Tighten bullet openings around measurable outcomes such as latency, uptime, or release speed.",
    projects:
      "Relevant production work supports the application. Call out deployment tooling, database design choices, and automated checks where applicable.",
  },
  improvedBullets: [
    {
      original:
        "Built and maintained web application features using React and Node.js.",
      improved:
        "Delivered accessible React and TypeScript features backed by Node.js REST APIs, supporting weekly releases with zero critical regressions.",
      reason:
        "Adds TypeScript, REST APIs, accessibility, and delivery context directly tied to the job description.",
    },
    {
      original: "Worked with databases and improved backend performance.",
      improved:
        "Refactored high-traffic PostgreSQL queries and added indexing strategies to reduce API p95 response times under peak load.",
      reason:
        "Replaces vague wording with the target database technology and a verifiable performance outcome.",
    },
  ],
};

export async function getExample(signal: AbortSignal): Promise<Report> {
  if (signal.aborted) {
    throw new DOMException("The operation was aborted.", "AbortError");
  }
  return sampleReport;
}
