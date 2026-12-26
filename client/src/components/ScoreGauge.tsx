import { PieChart, Pie, Cell } from "recharts";
import { getScoreColor } from "../utils/formatDate";
export function ScoreGauge({ score }: { score: number }) {
  const safe = Number.isFinite(score)
    ? Math.max(0, Math.min(100, Math.round(score)))
    : 0;
  const status = getScoreColor(safe);
  return (
    <section className="score-panel">
      <div
        className="score-ring"
        role="img"
        aria-label={`Alignment score: ${safe} out of 100`}
      >
        <div aria-hidden="true">
          <PieChart width={158} height={158}>
            <Pie
              data={[{ value: safe }, { value: 100 - safe }]}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={63}
              outerRadius={69}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              <Cell fill="var(--accent)" />
              <Cell fill="var(--chart-track)" />
            </Pie>
          </PieChart>
          <div className="ring-number mono">
            {safe}
            <span>/ 100</span>
          </div>
        </div>
      </div>
      <div className="score-copy">
        <p className="eyebrow">ALIGNMENT SCORE</p>
        <h2>{status.label}</h2>
        <p>{status.detail}</p>
        <p className="score-note">
          This score measures alignment with the posting, not the likelihood of
          an interview.
        </p>
      </div>
    </section>
  );
}
