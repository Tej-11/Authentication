import { useState, useEffect } from 'react';
import { getHome } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [homeData, setHomeData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getHome()
      .then(setHomeData)
      .catch((err) => {
        if (err.message.includes('expired') || err.message.includes('log in')) {
          logout();
          navigate('/login');
        } else {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));
  }, [logout, navigate]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="spinner-wrap">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {homeData && (
        <>
          <div className="welcome-banner">
            <h2>{homeData.message}</h2>
            <p>You are authenticated and your session is active.</p>
          </div>

          <div className="info-grid">
            <div className="info-card">
              <div className="info-label">User ID</div>
              <div className="info-value">{homeData.user.sub}</div>
            </div>
            <div className="info-card">
              <div className="info-label">Role</div>
              <div className="info-value">
                <span className={`role-badge role-${homeData.user.role}`}>
                  {homeData.user.role}
                </span>
              </div>
            </div>
            <div className="info-card">
              <div className="info-label">Access Level</div>
              <div className="info-value">
                {homeData.user.role === 'admin' ? 'Full access (Admin)' : 'Standard user'}
              </div>
            </div>
          </div>

          {homeData.user.role === 'admin' && (
            <div className="admin-notice">
              You have admin privileges. Visit the{' '}
              <a href="/users">Users page</a> to manage roles.
            </div>
          )}
        </>
      )}
    </div>
  );
}
