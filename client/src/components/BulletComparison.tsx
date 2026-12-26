import { CopyButton } from "./Interface";
import { numberLabel } from "../utils/formatDate";
import type { Report } from "../services/authService";
export function BulletComparison({
  bullets = [],
}: {
  bullets?: Report["improvedBullets"];
}) {
  return (
    <section className="report-section">
      <div className="report-heading">
        <div>
          <p className="eyebrow">04 / REVISIONS</p>
          <h2>Bullet revisions</h2>
        </div>
        {bullets.length > 0 && (
          <CopyButton
            label="Copy all revisions"
            text={bullets.map((b, i) => `${i + 1}. ${b.improved}`).join("\n\n")}
          />
        )}
      </div>
      {!bullets.length && (
        <p className="muted">No bullet revisions were provided.</p>
      )}
      {bullets.map((bullet, i) => (
        <article className="bullet-pair" key={i}>
          <div className="bullet-grid">
            <div>
              <h3 className="mono">{numberLabel(i + 1)} / ORIGINAL</h3>
              <p>{bullet.original}</p>
            </div>
            <div>
              <div className="bullet-tools">
                <h3 className="mono">REVISED</h3>
                <CopyButton
                  text={bullet.improved}
                  description={`Copy revised bullet ${i + 1}`}
                />
              </div>
              <p>{bullet.improved}</p>
            </div>
          </div>
          {bullet.reason && (
            <p className="rationale">
              <strong>Why this revision</strong> {bullet.reason}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}
