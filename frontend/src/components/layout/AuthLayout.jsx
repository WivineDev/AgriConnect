import { Link } from 'react-router-dom';

export default function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <aside className="auth-visual">
        <div className="auth-overlay">
          <small>ROOTED IN RWANDA</small>
          <h2>Good things grow<br />when we connect.</h2>
          <p>Join a community of farmers and buyers building a stronger local food system.</p>
          <span>Fresh connections. Fair opportunities.</span>
        </div>
      </aside>
      <section className="auth-content">
        <div className="auth-language">EN⌄</div>
        <div className="auth-panel">
          <Link to="/" className="auth-brand" aria-label="AgriConnect Rwanda">
            <img src="/logos/AgriConnect-Rwanda.png" alt="AgriConnect Rwanda" />
          </Link>
          {children}
        </div>
        <footer className="auth-footer">
          <span>© 2026 AgriConnect Rwanda</span>
          <div><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="#help">Get help</a></div>
        </footer>
      </section>
    </div>
  );
}
