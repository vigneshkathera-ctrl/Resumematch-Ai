import { numberLabel } from "../utils/formatDate";
export function ActionList({ items = [] }: { items?: string[] }) {
  return (
    <section className="report-section">
      <div className="report-heading">
        <div>
          <p className="eyebrow">02 / PRIORITIES</p>
          <h2>Recommended actions</h2>
        </div>
      </div>
      {items.length ? (
        <ol className="action-list">
          {items.map((item, i) => (
            <li key={i}>
              <span className="mono">{numberLabel(i + 1)}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="muted">No actions were provided.</p>
      )}
    </section>
  );
}
