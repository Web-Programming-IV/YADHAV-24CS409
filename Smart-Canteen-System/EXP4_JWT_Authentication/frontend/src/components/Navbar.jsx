import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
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
            <div className="brand-sub">Smart Canteen – EXP4 Auth</div>
          </div>
        </Link>

        <nav className="nav-links">
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
              <NavLink to="/register" className="nav-link">
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/profile" className="nav-link">
                Profile
              </NavLink>
              {isAdmin && (
                <NavLink to="/admin" className="nav-link">
                  Admin Dashboard
                </NavLink>
              )}
              <span className="role-chip">
                {user.fullName} ({user.role})
              </span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleLogout}
              >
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
