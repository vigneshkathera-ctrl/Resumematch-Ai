import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Notice } from "./Interface";
type Field = "name" | "email" | "password" | "confirm";
export function AuthForm({ registering = false }: { registering?: boolean }) {
  const auth = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const from = location.state?.from;
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setError("");
    const issues: Partial<Record<Field, string>> = {};
    if (registering && form.name.trim().length < 2)
      issues.name = "Enter at least two characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      issues.email = "Enter a valid email address.";
    if (!form.password) issues.password = "Enter your password.";
    else if (registering && form.password.length < 6)
      issues.password = "Use at least six characters.";
    if (registering && form.confirm !== form.password)
      issues.confirm = "Passwords do not match.";
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      document.getElementById("field-" + first)?.focus();
      return;
    }
    setBusy(true);
    try {
      if (registering)
        await auth.register(form.name.trim(), form.email.trim(), form.password);
      else await auth.login(form.email.trim(), form.password);
      navigate(
        !registering && from?.pathname?.startsWith("/")
          ? `${from.pathname}${from.search || ""}${from.hash || ""}`
          : "/analyze",
        { replace: true },
      );
    } catch (e) {
      setError(
        (e as Error).message || "Please check your details and try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  function field(
    id: Field,
    label: string,
    type: string,
    autoComplete: string,
    placeholder?: string,
  ) {
    return (
      <div className="field">
        <label htmlFor={"field-" + id}>{label}</label>
        <div className="auth-input-row">
          <input
            id={"field-" + id}
            name={id}
            type={type === "password" && show ? "text" : type}
            autoComplete={autoComplete}
            placeholder={placeholder}
            value={form[id]}
            required
            maxLength={id === "name" ? 60 : undefined}
            aria-invalid={!!errors[id]}
            aria-describedby={errors[id] ? "error-" + id : undefined}
            onChange={(e) => {
              setForm({ ...form, [id]: e.target.value });
              setErrors({ ...errors, [id]: undefined });
            }}
          />
          {id === "password" && (
            <button
              type="button"
              className="icon-button"
              aria-label={show ? "Hide passwords" : "Show passwords"}
              onClick={() => setShow((v) => !v)}
            >
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          )}
        </div>
        {errors[id] && (
          <small className="field-error" id={"error-" + id}>
            {errors[id]}
          </small>
        )}
      </div>
    );
  }
  return (
    <section className="auth-wrap frame">
      <div className="auth-panel">
        <div className="auth-heading">
          <p className="eyebrow">
            <i className="marker" />{" "}
            {registering ? "NEW ACCOUNT" : "YOUR WORKSPACE"}
          </p>
          <h1>{registering ? "Create an account." : "Welcome back."}</h1>
          <p>
            {registering
              ? "Set up a workspace for your resume reports."
              : "Sign in to review your reports or start a new analysis."}
          </p>
        </div>
        {error && <Notice>{error}</Notice>}
        <form onSubmit={submit} noValidate>
          {registering &&
            field("name", "Full name", "text", "name", "Alex Morgan")}
          {field(
            "email",
            "Email address",
            "email",
            "email",
            "name@example.com",
          )}
          {field(
            "password",
            registering ? "Password (at least 6 characters)" : "Password",
            "password",
            registering ? "new-password" : "current-password",
          )}
          {registering &&
            field("confirm", "Confirm password", "password", "new-password")}
          <button
            type="submit"
            disabled={busy}
            className="button primary auth-submit"
          >
            {busy
              ? registering
                ? "Creating account…"
                : "Signing in…"
              : registering
                ? "Create account"
                : "Sign in"}{" "}
            <ArrowRight size={17} />
          </button>
        </form>
        <div className="auth-bottom">
          <p>
            {registering ? "Already have an account?" : "New to ResumeMatch?"}{" "}
            <Link to={registering ? "/login" : "/register"}>
              {registering ? "Sign in" : "Create an account"}
            </Link>
          </p>
          {!registering && (
            <button
              type="button"
              disabled={busy}
              className="text-button compact demo-button"
              onClick={() => {
                setError("");
                setErrors({});
                setForm({
                  ...form,
                  email: "demo.candidate@example.com",
                  password: "Password123!",
                });
              }}
            >
              Fill demo credentials
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
