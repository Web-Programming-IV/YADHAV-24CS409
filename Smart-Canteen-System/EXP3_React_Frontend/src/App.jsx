import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import MyOrders from './pages/MyOrders.jsx';

function App() {
  const [showLoginNote, setShowLoginNote] = useState(false);

  return (
    <div className="app-shell">
      <Navbar onLoginClick={() => setShowLoginNote((prev) => !prev)} />

      {showLoginNote && (
        <div className="container" style={{ marginTop: '16px' }}>
          <div className="alert alert-success">
            Full JWT authentication (Registration, Login, Protected Routes, and
            Admin Access) is implemented in{' '}
            <strong>Experiment 4 (EXP4_JWT_Authentication)</strong> and integrated
            end-to-end in <strong>Experiment 6</strong>.{' '}
            <button
              type="button"
              className="btn btn-outline"
              style={{ marginLeft: '12px', padding: '4px 12px' }}
              onClick={() => setShowLoginNote(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<MyOrders />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
