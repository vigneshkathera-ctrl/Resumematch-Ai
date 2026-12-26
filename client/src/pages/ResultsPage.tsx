import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Printer, Trash2 } from "lucide-react";
import {
  analysisService,
  getExample,
  type Report,
} from "../services/authService";
import { formatDate } from "../utils/formatDate";
import { ScoreGauge } from "../components/ScoreGauge";
import { SkillChips } from "../components/SkillChips";
import { ActionList } from "../components/ActionList";
import { SectionFeedback } from "../components/SectionFeedback";
import { BulletComparison } from "../components/BulletComparison";
import { ConfirmDialog, Notice, Pending } from "../components/Interface";
export function ResultsPage({ example = false }: { example?: boolean }) {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const incoming = state?.analysis as Report | undefined;
  const routed = !example && incoming && incoming._id === id ? incoming : null;
  const [loaded, setLoaded] = useState<{
    key: string;
    data?: Report;
    error?: string;
  } | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [retry, setRetry] = useState(0);
  const requestKey = `${example ? "sample" : id}:${retry}`;
  const response = loaded?.key === requestKey ? loaded : null;
  const analysis = routed || response?.data;
  const loading = !routed && !response;
  const error = response?.error;
  useEffect(() => {
    if (routed) return;
    let alive = true;
    const controller = new AbortController();
    const request = example
      ? getExample(controller.signal)
      : analysisService.getAnalysisById(id!).then((r) => {
          if (!r.success || !r.data)
            throw new Error(r.message || "Report not found.");
          return r.data;
        });
    request.then(
      (data) => {
        if (alive) setLoaded({ key: requestKey, data });
      },
      (e) => {
        if (alive)
          setLoaded({
            key: requestKey,
            error: e.message || "The report could not be loaded.",
          });
      },
    );
    return () => {
      alive = false;
      controller.abort();
    };
  }, [example, id, requestKey, routed]);
  async function remove() {
    setDeleting(true);
    setDeleteError("");
    try {
      const result = await analysisService.deleteAnalysis(id!);
      if (!result.success)
        throw new Error(result.message || "The report was not deleted.");
      navigate("/history", { replace: true });
    } catch (e) {
      setConfirm(false);
      setDeleteError((e as Error).message);
    } finally {
      setDeleting(false);
    }
  }
  return (
    <div className="frame report print-page">
      <div className="report-toolbar no-print">
        <Link to={example ? "/" : "/analyze"} className="text-button">
          <ArrowLeft size={16} /> {example ? "Overview" : "Back to workspace"}
        </Link>
        {analysis && (
          <div>
            <button
              className="button outline small"
              onClick={() => window.print()}
            >
              <Printer size={16} /> Print / Save PDF
            </button>
            {!example && (
              <button
                className="icon-button quiet-danger"
                aria-label="Delete report"
                onClick={() => setConfirm(true)}
              >
                <Trash2 size={17} />
              </button>
            )}
          </div>
        )}
      </div>
      {loading ? (
        <Pending>Loading report…</Pending>
      ) : error || !analysis ? (
        <div className="simple-state">
          <h1>Report unavailable.</h1>
          <Notice>{error || "This report could not be found."}</Notice>
          <button
            className="button outline"
            onClick={() => setRetry((v) => v + 1)}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <header className="dossier-header">
            <div className="print-only mono">
              RESUMEMATCH / EXECUTIVE DOSSIER
            </div>
            <p className="eyebrow">
              <i className="marker" />{" "}
              {example ? "ILLUSTRATIVE REPORT" : "MATCH REPORT"}
            </p>
            <h1>{analysis.jobTitle}</h1>
            <p className="mono">
              {example
                ? "Sample analysis · For illustration only"
                : formatDate(analysis.createdAt)}
            </p>
          </header>
          {deleteError && (
            <Notice dismiss={() => setDeleteError("")}>{deleteError}</Notice>
          )}
          <ScoreGauge score={analysis.matchScore} />
          <SkillChips
            matched={analysis.matchedSkills}
            missing={analysis.missingKeywords}
          />
          <ActionList items={analysis.topActions} />
          <SectionFeedback feedback={analysis.sectionFeedback} />
          <BulletComparison bullets={analysis.improvedBullets} />
          <div className="report-bottom no-print">
            <Link className="text-button" to={example ? "/" : "/history"}>
              <ArrowLeft size={15} /> {example ? "Overview" : "All reports"}
            </Link>
            <Link to="/analyze" className="button primary">
              New analysis <ArrowRight size={16} />
            </Link>
          </div>
          <ConfirmDialog
            open={confirm}
            title="Delete this report?"
            working={deleting}
            onCancel={() => setConfirm(false)}
            onConfirm={remove}
          >
            This permanently removes the report from your analysis history.
          </ConfirmDialog>
        </>
      )}
    </div>
  );
}
