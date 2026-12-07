import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="page-shell">
      <section className="auth-card dashboard-card">
        <div className="dashboard-header">
          <div>
            <span className="brand-badge">Authenticated Admin</span>
            <h1>
              Welcome, {admin?.firstName} {admin?.lastName}
            </h1>
            <p className="field-hint">
              Signed in via JWT authentication. Use your username or email for future logins.
            </p>
          </div>
          <button type="button" className="btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="profile-grid">
          <div className="profile-item">
            <div className="profile-label">Username</div>
            <div className="profile-value">{admin?.username}</div>
          </div>

          <div className="profile-item">
            <div className="profile-label">Role</div>
            <div className="profile-value" style={{ textTransform: 'capitalize' }}>
              {admin?.role}
            </div>
          </div>

          <div className="profile-item">
            <div className="profile-label">Email</div>
            <div className="profile-value">{admin?.email}</div>
          </div>

          <div className="profile-item">
            <div className="profile-label">Phone Number</div>
            <div className="profile-value">{admin?.phoneNumber}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
