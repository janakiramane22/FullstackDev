import { NavLink } from 'react-router-dom';

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="page-shell">
      <section className="auth-card">
        <header className="brand-header">
          <span className="brand-badge">Admin Portal</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </header>

        <nav className="auth-tabs" aria-label="Authentication navigation">
          <NavLink
            to="/login"
            className={({ isActive }) => `auth-tab ${isActive ? 'active' : ''}`}
          >
            Admin Login
          </NavLink>
          <NavLink
            to="/register"
            className={({ isActive }) => `auth-tab ${isActive ? 'active' : ''}`}
          >
            Admin Registration
          </NavLink>
        </nav>

        {children}
      </section>
    </main>
  );
}
