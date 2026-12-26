import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
export function NotFoundPage() {
  return (
    <section className="frame not-found">
      <p className="eyebrow">
        <i className="marker" /> ERROR / 404
      </p>
      <h1>Page not found.</h1>
      <p>This page may have moved or no longer exists.</p>
      <Link className="button outline" to="/">
        <ArrowLeft size={16} /> Back to overview
      </Link>
    </section>
  );
}
