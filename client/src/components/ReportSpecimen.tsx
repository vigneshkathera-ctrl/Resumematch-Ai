export function ReportSpecimen() {
  return (
    <figure
      className="specimen"
      aria-label="Illustration of a sample report: score, skill coverage, and recommended edits"
    >
      <div className="specimen-grid" aria-hidden="true">
        <i className="cross tl" />
        <i className="cross tr" />
        <i className="cross bl" />
        <i className="cross br" />
        <svg
          className="drafting-lines"
          viewBox="0 0 500 384"
          preserveAspectRatio="none"
        >
          <path
            d="M35 192H465 M250 34V350 M48 310L434 75 M69 69L435 312"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 5"
            fill="none"
          />
          <circle
            cx="250"
            cy="192"
            r="137"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
        <div className="spec-index top">RM / 001</div>
        <div className="spec-index bottom">A — A</div>
        <div className="back-sheet" />
        <div className="front-sheet">
          <div className="sheet-kicker">
            <span>
              <i /> RESUMEMATCH
            </span>
            <span>01 / 01</span>
          </div>
          <div className="sheet-title">Match report</div>
          <div className="sheet-sub">RESUME × JOB DESCRIPTION</div>
          <div className="sheet-main">
            <div className="sheet-ring">
              <svg viewBox="0 0 78 78">
                <circle
                  cx="39"
                  cy="39"
                  r="32"
                  fill="none"
                  stroke="var(--chart-track)"
                  strokeWidth="4"
                />
                <circle
                  cx="39"
                  cy="39"
                  r="32"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="4"
                  strokeDasharray="165 201"
                  transform="rotate(-90 39 39)"
                />
              </svg>
              <span>
                82<small>/ 100</small>
              </span>
            </div>
            <div className="sheet-notes">
              <span>ALIGNMENT SCORE</span>
              <b>Strong alignment</b>
              <i />
              <i />
            </div>
          </div>
          <div className="sheet-columns">
            <div>
              <b>
                <span /> MATCHED SKILLS
              </b>
              <i />
              <i />
            </div>
            <div>
              <b>
                <span /> KEYWORD GAPS
              </b>
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mono">
        <span>
          <i className="marker" /> FIG. 01
        </span>
        <span>REPORT SPECIMEN</span>
      </figcaption>
    </figure>
  );
}
