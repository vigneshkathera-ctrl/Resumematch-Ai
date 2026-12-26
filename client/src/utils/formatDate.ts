export function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(date)
    : "";
}
export function getScoreColor(score: number) {
  return score >= 80
    ? {
        tone: "positive",
        label: "Strong alignment",
        detail:
          "Your resume covers many of the requirements. Use the report to find what still needs attention.",
      }
    : score >= 60
      ? {
          tone: "moderate",
          label: "Partial alignment",
          detail:
            "Your resume covers some requirements. Start with the gaps and the highest-priority edits below.",
        }
      : {
          tone: "risk",
          label: "Limited alignment",
          detail:
            "Several requirements are not reflected in your resume. Review the gaps and add only what your experience supports.",
        };
}
export const numberLabel = (n: number) => String(n).padStart(2, "0");
