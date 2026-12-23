import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalCount } = useCart();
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
            <div className="brand-sub">Smart Canteen – EXP6</div>
          </div>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-link">Home</NavLink>
          <NavLink to="/menu" className="nav-link">Menu</NavLink>
          <NavLink to="/cart" className="nav-link">
            Cart {totalCount > 0 && <span className="nav-badge">{totalCount}</span>}
          </NavLink>

          {isAuthenticated ? (
            <>
              {isAdmin ? (
                <NavLink to="/admin" className="nav-link">Admin</NavLink>
              ) : (
                <>
                  <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
                  <NavLink to="/orders" className="nav-link">My Orders</NavLink>
                </>
              )}
              <span className="role-chip">{user.fullName}</span>
              <button type="button" className="btn btn-primary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">Login</NavLink>
              <NavLink to="/register" className="btn btn-primary">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
