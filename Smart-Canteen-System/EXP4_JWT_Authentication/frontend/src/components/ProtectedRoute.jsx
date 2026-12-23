import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="container section">
        <p>Verifying authentication session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="container section">
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--error)', marginBottom: '10px' }}>
            Access Denied (403)
          </h2>
          <p>
            This page is restricted to <strong>Admin</strong> accounts only.
            Your current role is <strong>{user.role}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
