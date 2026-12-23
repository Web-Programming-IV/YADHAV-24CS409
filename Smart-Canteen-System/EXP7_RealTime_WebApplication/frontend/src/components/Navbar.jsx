import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useSocket } from '../context/SocketContext.jsx';

function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { connected, notifications, unreadCount, clearNotifications } = useSocket();
  const [openNotif, setOpenNotif] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">FB</span>
          <div>
            <div className="brand-title">FreshBite</div>
            <div className="brand-sub">Smart Canteen – EXP7 Live</div>
          </div>
        </Link>

        <nav className="nav-links">
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/register" className="nav-link">Register</NavLink>
            </>
          ) : (
            <>
              <span className={`conn-dot ${connected ? 'online' : 'offline'}`}>
                {connected ? 'Live' : 'Offline'}
              </span>

              {isAdmin ? (
                <>
                  <NavLink to="/admin" className="nav-link">Admin Dashboard</NavLink>
                  <NavLink to="/live-orders" className="nav-link">Live Orders</NavLink>
                </>
              ) : (
                <>
                  <NavLink to="/student" className="nav-link">Order Food</NavLink>
                  <NavLink to="/live-orders" className="nav-link">My Live Orders</NavLink>
                </>
              )}

              <div className="notif-wrapper">
                <button
                  type="button"
                  className="notif-btn"
                  onClick={() => setOpenNotif((prev) => !prev)}
                  aria-label="Toggle notifications"
                >
                  Alerts {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
                </button>
                {openNotif && (
                  <div className="notif-dropdown">
                    <div className="notif-head">
                      <strong>Live Notifications</strong>
                      <button type="button" className="link-btn" onClick={clearNotifications}>
                        Clear
                      </button>
                    </div>
                    {notifications.length === 0 ? (
                      <p style={{ padding: '12px', color: 'var(--muted)' }}>
                        No new notifications yet.
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <div className="notif-item" key={n.id}>
                          <strong>{n.title}</strong>
                          <p>{n.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              <span className="role-chip">{user.fullName}</span>
              <button type="button" className="btn btn-primary" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
