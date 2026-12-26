import type { Report } from "../services/authService";
export function SectionFeedback({
  feedback,
}: {
  feedback: Report["sectionFeedback"];
}) {
  return (
    <section className="report-section">
      <div className="report-heading">
        <div>
          <p className="eyebrow">03 / REVIEW</p>
          <h2>Section feedback</h2>
        </div>
      </div>
      <div className="feedback-grid">
        {(["summary", "skills", "experience", "projects"] as const).map(
          (key, i) => (
            <article key={key}>
              <span className="mono">0{i + 1}</span>
              <h3>{key[0].toUpperCase() + key.slice(1)}</h3>
              <p>{feedback?.[key] || "No feedback for this section."}</p>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
