import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus, Search, Trash2 } from "lucide-react";
import { analysisService, type Report } from "../services/authService";
import { formatDate, getScoreColor } from "../utils/formatDate";
import { ConfirmDialog, Notice, Pending } from "../components/Interface";
export function HistoryPage() {
  const [version, refresh] = useState(0);
  const [loaded, setLoaded] = useState<{
    version: number;
    reports?: Report[];
    error?: string;
  } | null>(null);
  const [query, setQuery] = useState("");
  const response = loaded?.version === version ? loaded : null;
  const reports = response?.reports || [];
  const loading = !response;
  const error = response?.error;
  const [deleteError, setDeleteError] = useState("");
  const [selected, setSelected] = useState<Report | null>(null);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    let active = true;
    analysisService
      .getAnalyses()
      .then((result) => {
        if (!result.success || !result.data)
          throw new Error(result.message || "No response was received.");
        if (active) setLoaded({ version, reports: result.data });
      })
      .catch((e) => {
        if (active)
          setLoaded({
            version,
            error: e.message || "History could not be loaded.",
          });
      });
    return () => {
      active = false;
    };
  }, [version]);
  async function remove() {
    if (!selected) return;
    setDeleting(true);
    setDeleteError("");
    try {
      const result = await analysisService.deleteAnalysis(selected._id);
      if (!result.success)
        throw new Error(result.message || "The report was not deleted.");
      setSelected(null);
      refresh((v) => v + 1);
    } catch (e) {
      setSelected(null);
      setDeleteError((e as Error).message);
    } finally {
      setDeleting(false);
    }
  }
  const filtered = reports.filter((item) =>
    item.jobTitle.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="frame history">
      <div className="page-heading history-heading">
        <div>
          <p className="eyebrow">
            <i className="marker" /> WORKSPACE / ARCHIVE
          </p>
          <h1>Analysis history.</h1>
          <p>Reopen or remove your saved reports.</p>
        </div>
        <Link className="button primary" to="/analyze">
          <Plus size={17} /> New analysis
        </Link>
      </div>
      {deleteError && (
        <Notice dismiss={() => setDeleteError("")}>{deleteError}</Notice>
      )}
      {loading ? (
        <Pending>Loading analysis history…</Pending>
      ) : error ? (
        <div className="simple-state">
          <Notice>{error}</Notice>
          <button
            className="button outline"
            onClick={() => refresh((v) => v + 1)}
          >
            Try again
          </button>
        </div>
      ) : reports.length === 0 ? (
        <div className="empty-ledger">
          <h2>No reports yet.</h2>
          <p>Your first analysis will appear here.</p>
          <Link className="button outline" to="/analyze">
            Start an analysis <ArrowUpRight size={15} />
          </Link>
        </div>
      ) : (
        <>
          <div className="search-row">
            <label>
              <Search size={17} />
              <span className="sr-only">Search by job title</span>
              <input
                type="search"
                placeholder="Search by job title"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <span className="mono" role="status">
              {filtered.length} {filtered.length === 1 ? "REPORT" : "REPORTS"}
            </span>
          </div>
          <div className="ledger-head mono" aria-hidden="true">
            <span>SCORE</span>
            <span>TARGET ROLE</span>
            <span>DATE</span>
          </div>
          {filtered.length ? (
            <ul className="ledger">
              {filtered.map((item) => (
                <li key={item._id}>
                  <span
                    className={
                      "ledger-score mono " + getScoreColor(item.matchScore).tone
                    }
                  >
                    {Math.round(item.matchScore)}
                    <small>/100</small>
                  </span>
                  <div className="ledger-role">
                    <Link to={`/results/${item._id}`}>
                      {item.jobTitle} <ArrowUpRight size={15} />
                    </Link>
                    <p>
                      {item.matchedSkills?.length || 0} matched ·{" "}
                      {item.missingKeywords?.length || 0} missing
                    </p>
                  </div>
                  <time className="mono" dateTime={item.createdAt}>
                    {formatDate(item.createdAt)}
                  </time>
                  <button
                    className="icon-button quiet-danger"
                    aria-label={`Delete report for ${item.jobTitle}`}
                    onClick={() => setSelected(item)}
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-ledger">
              <h2>No matching reports.</h2>
              <p>Try a different job title.</p>
              <button className="text-button" onClick={() => setQuery("")}>
                Clear search
              </button>
            </div>
          )}
        </>
      )}
      <ConfirmDialog
        open={!!selected}
        title="Delete this report?"
        working={deleting}
        onCancel={() => setSelected(null)}
        onConfirm={remove}
      >
        This permanently removes the report for {selected?.jobTitle}.
      </ConfirmDialog>
    </section>
  );
}
