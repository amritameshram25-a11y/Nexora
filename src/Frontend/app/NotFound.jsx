import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="home-page">
      <section className="empty-state">
        <h1>Page not found</h1>
        <p>The page you requested does not exist.</p>
        <Link className="claim-button" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
}
