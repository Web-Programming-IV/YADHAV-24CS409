import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OrderSummary from '../components/OrderSummary.jsx';
import { useCart } from '../context/CartContext.jsx';
import { createOrder } from '../services/api.js';

function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    phoneNumber: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.customerName.trim() || !form.customerEmail.trim() || !form.phoneNumber.trim()) {
      setError('Please fill in your name, email address, and phone number.');
      return;
    }

    if (!/^\d{10}$/.test(form.phoneNumber.trim())) {
      setError('Phone number must contain exactly 10 digits.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customerName: form.customerName.trim(),
        customerEmail: form.customerEmail.trim(),
        phoneNumber: form.phoneNumber.trim(),
        items: cartItems.map((item) => ({
          foodId: item.foodId,
          quantity: item.quantity,
        })),
      };

      const res = await createOrder(payload);
      const createdOrder = res.data?.data;

      setSuccess(
        `Order placed successfully! Order ID: ${createdOrder?._id || 'Saved'}. Redirecting to My Orders...`
      );
      clearCart();
      setTimeout(() => navigate('/orders'), 1600);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to place order. Ensure the EXP2 backend server is running at http://localhost:5000.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0 && !success) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h3>Nothing to checkout</h3>
            <p style={{ marginBottom: '18px' }}>
              Please add items to your cart before placing an order.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Browse Menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Checkout</h1>
        <p className="section-subtitle">
          Enter your details to confirm and send your order to POST /api/orders.
        </p>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="two-col">
          <form className="panel" onSubmit={handleSubmit}>
            <h3 className="section-title" style={{ marginBottom: '14px' }}>
              Customer Information
            </h3>

            <div className="form-group">
              <label htmlFor="customerName">Customer Name</label>
              <input
                id="customerName"
                name="customerName"
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                value={form.customerName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="customerEmail">Email Address</label>
              <input
                id="customerEmail"
                name="customerEmail"
                type="email"
                className="form-input"
                placeholder="student@college.edu"
                value={form.customerEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                className="form-input"
                placeholder="10-digit mobile number"
                value={form.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting || Boolean(success)}
            >
              {submitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>

          <OrderSummary items={cartItems} subtotal={subtotal} />
        </div>
      </div>
    </section>
  );
}

export default Checkout;
