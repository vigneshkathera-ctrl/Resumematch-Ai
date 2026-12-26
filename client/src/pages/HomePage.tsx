import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  FileSearch,
  FileText,
  ListChecks,
  PencilLine,
  TextCursorInput,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ReportSpecimen } from "../components/ReportSpecimen";
export function HomePage() {
  const { isAuthenticated } = useAuth();
  return (
    <>
      <section className="frame hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <i className="marker" /> RESUME ANALYSIS / 01
          </p>
          <h1>
            Know how your
            <br className="hero-break" /> resume <em>fits.</em>
          </h1>
          <p className="hero-description">
            Compare your resume with a job description. See where you align,
            what’s missing, and what to revise before you apply.
          </p>
          <div className="button-row hero-actions">
            <Link
              to={isAuthenticated ? "/analyze" : "/register"}
              className="button primary"
            >
              Analyze your resume <ArrowRight size={17} />
            </Link>
            <Link to="/sample-report" className="button outline">
              View sample report
            </Link>
          </div>
        </div>
        <ReportSpecimen />
      </section>
      <section className="frame capabilities" aria-labelledby="cap-title">
        <div className="section-band">
          <h2 className="eyebrow" id="cap-title">
            <i className="marker" /> THE CAPABILITIES
          </h2>
          <span className="mono">INDEX / 01—03</span>
        </div>
        <div className="cap-grid">
          <article>
            <div className="cap-meta">
              <span>01</span>
              <ChartNoAxesColumnIncreasing size={23} strokeWidth={1.45} />
            </div>
            <h3>Match score</h3>
            <p>
              See how closely your experience aligns with the requirements of a
              specific role.
            </p>
          </article>
          <article>
            <div className="cap-meta">
              <span>02</span>
              <FileSearch size={23} strokeWidth={1.45} />
            </div>
            <h3>Keyword gaps</h3>
            <p>
              Identify the skills and terms in the job description that your
              resume doesn’t yet reflect.
            </p>
          </article>
          <article>
            <div className="cap-meta">
              <span>03</span>
              <PencilLine size={23} strokeWidth={1.45} />
            </div>
            <h3>Bullet revisions</h3>
            <p>
              Compare original and revised bullets, with a clear reason for each
              suggested edit.
            </p>
          </article>
        </div>
      </section>
      <section id="workflow" className="workflow">
        <div className="frame">
          <div className="section-band">
            <h2 className="eyebrow">
              <i className="marker" /> THE WORKFLOW
            </h2>
            <ArrowDown size={16} />
          </div>
          <h3>From resume to report.</h3>
          <div className="workflow-grid">
            <div>
              <FileText size={19} />
              <div>
                <strong>Upload a PDF</strong>
                <p>Start with a text-selectable resume.</p>
              </div>
            </div>
            <div>
              <TextCursorInput size={19} />
              <div>
                <strong>Add the job description</strong>
                <p>Paste the posting for the role you want.</p>
              </div>
            </div>
            <div>
              <ListChecks size={19} />
              <div>
                <strong>Review your report</strong>
                <p>Prioritize edits, copy revisions, or export a PDF.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
