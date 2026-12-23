import { useEffect, useState } from 'react';
import { adminOverviewApi } from '../services/api.js';

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const res = await adminOverviewApi();
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load admin dashboard.');
      }
    };
    loadAdminData();
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 style={{ fontSize: '18pt', color: 'var(--forest-green)', marginBottom: '6px' }}>
          Admin Dashboard
        </h1>
        <p style={{ color: 'var(--muted)', marginBottom: '22px' }}>
          Protected Admin-only route: <code>GET /api/auth/admin</code>
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        {!data && !error && <p>Loading admin statistics...</p>}

        {data && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Registered Users</span>
                <strong>{data.stats.totalUsers}</strong>
              </div>
              <div className="stat-card">
                <span>Customer Accounts</span>
                <strong>{data.stats.totalCustomers}</strong>
              </div>
              <div className="stat-card">
                <span>Admin Accounts</span>
                <strong>{data.stats.totalAdmins}</strong>
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '14pt', color: 'var(--forest-green)', marginBottom: '12px' }}>
                Recent Accounts
              </h2>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Created At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.users.map((u) => (
                      <tr key={u._id}>
                        <td>{u.fullName}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                        <td>{new Date(u.createdAt).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default AdminDashboard;
