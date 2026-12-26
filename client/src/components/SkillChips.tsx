import { CopyButton } from "./Interface";
function Column({
  items,
  title,
  tone,
}: {
  items: string[];
  title: string;
  tone: string;
}) {
  return (
    <div className={"skill-column " + tone}>
      <div className="skill-title">
        <h3>
          {title} <span className="mono">{items.length}</span>
        </h3>
        {items.length > 0 && (
          <CopyButton
            text={items.join(", ")}
            description={"Copy " + title.toLowerCase()}
          />
        )}
      </div>
      {items.length ? (
        <ul>
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="muted">
          {tone === "positive"
            ? "No direct matches identified."
            : "No missing keywords identified."}
        </p>
      )}
    </div>
  );
}
export function SkillChips({
  matched = [],
  missing = [],
}: {
  matched?: string[];
  missing?: string[];
}) {
  return (
    <section className="report-section">
      <div className="report-heading">
        <div>
          <p className="eyebrow">01 / COVERAGE</p>
          <h2>Skills and keywords</h2>
        </div>
      </div>
      <div className="skill-grid">
        <Column items={matched} title="Matched skills" tone="positive" />
        <Column items={missing} title="Missing keywords" tone="risk" />
      </div>
    </section>
  );
}
