import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Checkout from './pages/Checkout.jsx';

function App() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            <span className="brand-badge">FB</span>
            <div>
              <div className="brand-title">FreshBite</div>
              <div className="brand-sub">Smart Canteen – EXP5 Validation</div>
            </div>
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end className="nav-link">
              Register Form
            </NavLink>
            <NavLink to="/login" className="nav-link">
              Login Form
            </NavLink>
            <NavLink to="/checkout" className="nav-link">
              Order Form
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>

      <footer className="footer">
        FreshBite – Smart Canteen | Experiment 5: Form Validation and Error Handling in React
      </footer>
    </div>
  );
}

export default App;
