import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  FileText,
  LoaderCircle,
  Plus,
  Upload,
  X,
} from "lucide-react";
import { Notice } from "../components/Interface";
import { analysisService } from "../services/authService";
import type { ApiError } from "../services/api";
const sampleJob =
  "Senior Full Stack Engineer\n\nWe are hiring an engineer to build and maintain accessible web products. You will partner with design and product, own features from design to release, and mentor other engineers.\n\nResponsibilities\n• Build and maintain React and TypeScript applications.\n• Design REST APIs with Node.js and PostgreSQL.\n• Improve testing, deployment, performance, and accessibility.\n\nQualifications\n• Four or more years of full-stack development.\n• Experience with React, TypeScript, Node.js, and PostgreSQL.\n• Familiarity with Docker, CI/CD, and automated testing.";
type Issue = {
  title: string;
  message: string;
  field?: "resume" | "description";
};
export function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<Issue | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const browse = useRef<HTMLButtonElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const navigate = useNavigate();
  function accept(next?: File) {
    if (!next || busy) return;
    setError(null);
    if (
      !next.name.toLowerCase().endsWith(".pdf") &&
      next.type !== "application/pdf"
    ) {
      setError({
        title: "PDF required",
        message: "Choose a PDF file to continue.",
        field: "resume",
      });
      return;
    }
    if (!next.size || next.size > 5 * 1024 * 1024) {
      setError({
        title: "Check the file size",
        message: "Choose a non-empty PDF no larger than 5 MB.",
        field: "resume",
      });
      return;
    }
    setFile(next);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError(null);
    if (!file) {
      setError({
        title: "Attach your resume",
        message: "Choose a text-selectable PDF.",
        field: "resume",
      });
      browse.current?.focus();
      return;
    }
    if (description.trim().length < 30) {
      setError({
        title: "Add more detail",
        message: "Enter at least 30 characters from the job description.",
        field: "description",
      });
      editor.current?.focus();
      return;
    }
    setBusy(true);
    setProgress(0);
    try {
      const body = new FormData();
      body.append("resume", file);
      body.append("jobDescription", description);
      const result = await analysisService.analyze(body, setProgress);
      if (!result.success || !result.data?._id)
        throw new Error(
          result.message || "No report was returned. Please try again.",
        );
      navigate(`/results/${result.data._id}`, {
        state: { analysis: result.data },
      });
    } catch (err) {
      const issue = err as ApiError;
      const next = issue.responseData?.isScannedPdf
        ? {
            title: "This PDF contains no selectable text",
            message:
              "Export a text-based PDF from your original document, or run text recognition on the scan before uploading again.",
          }
        : issue.status === 429
          ? {
              title: "Analysis limit reached",
              message:
                "Wait before trying another analysis. Your resume and job description are still here.",
            }
          : issue.code === "ECONNABORTED"
            ? {
                title: "The request timed out",
                message:
                  "The server took too long to respond. Your inputs are intact; try again in a moment.",
              }
            : issue.code === "ERR_NETWORK"
              ? {
                  title: "Could not reach the server",
                  message:
                    "Check your connection and try again. Your inputs are intact.",
                }
              : {
                  title: "Analysis could not be completed",
                  message: issue.message || "Check your inputs and try again.",
                };
      setError(next);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="frame workspace">
      <div className="page-heading">
        <p className="eyebrow">
          <i className="marker" /> WORKSPACE / NEW ANALYSIS
        </p>
        <h1>Analyze a resume.</h1>
        <p>Provide your resume and the posting for one role.</p>
      </div>
      <form onSubmit={submit} noValidate>
        <fieldset disabled={busy} className="analysis-form">
          <div className="work-step">
            <div className="step-heading">
              <span className="step-no mono">01</span>
              <div>
                <h2>Your resume</h2>
                <p>Upload a PDF with selectable text.</p>
              </div>
              <span className="mono step-meta">PDF / 5 MB MAX</span>
            </div>
            <input
              type="file"
              ref={input}
              hidden
              accept=".pdf,application/pdf"
              onChange={(e) => {
                accept(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            {file ? (
              <div className="file-row">
                <FileText size={23} />
                <div>
                  <strong>{file.name}</strong>
                  <span className="mono">
                    {Math.max(1, Math.round(file.size / 1024))} KB · PDF
                  </span>
                </div>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Remove resume"
                  onClick={() => {
                    setFile(null);
                    setError(null);
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <div
                className={"dropzone" + (drag ? " dragging" : "")}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!busy) setDrag(true);
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node))
                    setDrag(false);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  setDrag(false);
                  accept(e.dataTransfer.files[0]);
                }}
              >
                <Upload size={24} strokeWidth={1.5} />
                <strong>Drop your resume here</strong>
                <button
                  ref={browse}
                  type="button"
                  className="button outline small"
                  onClick={() => input.current?.click()}
                >
                  Browse PDF files
                </button>
              </div>
            )}
            {error?.field === "resume" && (
              <Notice title={error.title}>{error.message}</Notice>
            )}
          </div>
          <div className="work-step">
            <div className="step-heading">
              <span className="step-no mono">02</span>
              <div>
                <h2>
                  <label htmlFor="job-description">Job description</label>
                </h2>
                <p>Include responsibilities and required qualifications.</p>
              </div>
              <button
                type="button"
                className="text-button compact sample-trigger"
                onClick={() => {
                  setDescription(sampleJob);
                  if (error?.field === "description") setError(null);
                  editor.current?.focus();
                }}
              >
                <Plus size={15} /> Use sample description
              </button>
            </div>
            <textarea
              ref={editor}
              id="job-description"
              value={description}
              placeholder="Paste the full job description here…"
              rows={7}
              aria-invalid={error?.field === "description"}
              aria-describedby="description-count"
              onChange={(e) => {
                setDescription(e.target.value);
                if (error?.field === "description") setError(null);
              }}
            />
            <div className="counter mono" id="description-count">
              {description.length.toLocaleString()} characters · 30 minimum
            </div>
            {error?.field === "description" && (
              <Notice title={error.title}>{error.message}</Notice>
            )}
          </div>
          {error && !error.field && (
            <Notice title={error.title} dismiss={() => setError(null)}>
              {error.message}
            </Notice>
          )}
          <div className="workspace-submit">
            <span>Review your score and recommendations in the report.</span>
            <button type="submit" className="button primary">
              {busy ? (
                <>
                  <LoaderCircle size={17} className="spinner" />
                  {progress > 0 && progress < 100
                    ? `Uploading · ${progress}%`
                    : "Analyzing resume…"}
                </>
              ) : (
                <>
                  Run analysis <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>
          {busy && (
            <p className="sr-only" role="status">
              Analysis in progress.
            </p>
          )}
        </fieldset>
      </form>
    </section>
  );
}
