import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Interface";
import { useAuth } from "../context/AuthContext";
export function Footer() {
  const { isAuthenticated } = useAuth();
  return (
    <footer className="footer no-print">
      <div className="frame footer-row">
        <div>
          <Link
            className="wordmark footer-brand"
            to="/"
            aria-label="ResumeMatch home"
          >
            <Brand />
          </Link>
          <p>Resume analysis. Clear next steps.</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/#workflow">How it works</Link>
          <Link to={isAuthenticated ? "/history" : "/sample-report"}>
            {isAuthenticated ? "History" : "Sample report"}{" "}
            <ArrowUpRight size={13} />
          </Link>
        </nav>
        <span className="mono copyright">
          © {new Date().getFullYear()} ResumeMatch
        </span>
      </div>
    </footer>
  );
}
