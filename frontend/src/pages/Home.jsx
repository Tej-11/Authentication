import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1>JWT Auth Demo</h1>
        <p className="hero-subtitle">
          A React + Node.js application demonstrating JWT-based authentication
          with access tokens, refresh tokens, and role-based access control.
        </p>

        <div className="hero-actions">
          {isLoggedIn ? (
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/signup" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Sign In
              </Link>
            </>
          )}
          <Link to="/users" className="btn btn-ghost btn-lg">
            Browse Users
          </Link>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>JWT Access Tokens</h3>
            <p>Short-lived 15-minute tokens stored in memory for security.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Refresh Tokens</h3>
            <p>7-day HttpOnly cookies for seamless session renewal.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Role-Based Access</h3>
            <p>Admin and user roles with protected endpoints.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
