import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Navbar({ onLoginClick }) {
  const { totalCount } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">FB</span>
          <div>
            <div className="brand-title">FreshBite</div>
            <div className="brand-sub">Smart Canteen</div>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/menu" className="nav-link">
            Menu
          </NavLink>
          <NavLink to="/cart" className="nav-link">
            My Cart
            {totalCount > 0 && <span className="nav-badge">{totalCount}</span>}
          </NavLink>
          <NavLink to="/orders" className="nav-link">
            My Orders
          </NavLink>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLoginClick}
          >
            Login
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
