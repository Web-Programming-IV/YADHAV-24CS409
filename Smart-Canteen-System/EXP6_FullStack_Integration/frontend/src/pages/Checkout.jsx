import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { createOrderApi } from '../services/api.js';

function Checkout() {
  const { user } = useAuth();
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^\d{10}$/.test(phoneNumber.trim())) {
      setError('Phone number must contain exactly 10 digits.');
      return;
    }

    setLoading(true);
    try {
      const res = await createOrderApi({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        phoneNumber: phoneNumber.trim(),
        items: cartItems.map((i) => ({ foodId: i.foodId, quantity: i.quantity })),
      });
      setSuccess(`Order placed! Total verified by server: ₹${res.data.data.totalAmount}.`);
      clearCart();
      setTimeout(() => navigate('/orders'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !success) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ marginBottom: '14px' }}>Your cart is empty.</p>
            <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Checkout</h1>
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <div className="two-col">
          <form className="card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="cn">Customer Name</label>
              <input id="cn" className="form-input" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="ce">Customer Email</label>
              <input id="ce" type="email" className="form-input" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="ph">Phone Number (10 digits)</label>
              <input id="ph" className="form-input" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} maxLength={10} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading || Boolean(success)}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
          <aside className="card">
            <h3 className="section-title">Order Total</h3>
            {cartItems.map((i) => (
              <div className="summary-row" key={i.foodId}>
                <span>{i.foodName} × {i.quantity}</span>
                <span>₹{i.price * i.quantity}</span>
              </div>
            ))}
            <div className="summary-total">
              <span>Estimated Total</span>
              <span>₹{subtotal}</span>
            </div>
            <p style={{ color: 'var(--muted)' }}>
              Final total is verified on the server from MongoDB prices.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
