import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Profile() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ maxWidth: '760px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '18pt', color: 'var(--forest-green)', marginBottom: '6px' }}>
            User Profile
          </h1>
          <p style={{ color: 'var(--muted)', marginBottom: '22px' }}>
            Authenticated via protected route <code>GET /api/auth/profile</code>.
          </p>

          <table className="data-table" style={{ marginBottom: '22px' }}>
            <tbody>
              <tr>
                <th>Full Name</th>
                <td>{user.fullName}</td>
              </tr>
              <tr>
                <th>Email Address</th>
                <td>{user.email}</td>
              </tr>
              <tr>
                <th>Account Role</th>
                <td>
                  <strong>{user.role}</strong>
                </td>
              </tr>
              <tr>
                <th>User ID</th>
                <td>{user._id}</td>
              </tr>
              <tr>
                <th>Member Since</th>
                <td>{new Date(user.createdAt).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div className="alert alert-success">
            <strong>My Orders:</strong> Full order history integration with
            MongoDB is demonstrated in Experiment 6 (Full-Stack Integration).
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {isAdmin && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/admin')}
              >
                Open Admin Dashboard
              </button>
            )}
            <button type="button" className="btn btn-primary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
