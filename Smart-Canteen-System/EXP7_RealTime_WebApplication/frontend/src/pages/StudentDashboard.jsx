import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { createOrderApi, getFoodsApi } from '../services/api.js';

function StudentDashboard() {
  const { user } = useAuth();
  const { cartItems, addToCart, updateQty, clearCart, totalAmount } = useCart();
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getFoodsApi()
      .then((res) => setFoods(res.data?.data || []))
      .catch(() => setError('Could not load menu from backend server.'));
  }, []);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    if (cartItems.length === 0) {
      setError('Add at least one food item to your cart.');
      return;
    }
    if (!/^\d{10}$/.test(phoneNumber.trim())) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);
    try {
      const res = await createOrderApi({
        customerName: user.fullName,
        customerEmail: user.email,
        phoneNumber: phoneNumber.trim(),
        items: cartItems.map((i) => ({ foodId: i.foodId, quantity: i.quantity })),
      });
      const order = res.data.data;
      clearCart();
      navigate(`/track/${order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Welcome, {user.fullName}!</h1>
        <p className="section-sub">
          Order food below and watch live status updates arrive instantly via Socket.IO.
        </p>
        {error && <div className="alert alert-error">{error}</div>}

        <div className="two-col">
          <div className="food-grid">
            {foods.map((food) => (
              <article className="food-card" key={food._id}>
                <img src={food.image || '/images/idli.png'} alt={food.foodName} />
                <div className="food-card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <h3 style={{ color: 'var(--forest-green)' }}>{food.foodName}</h3>
                    <strong style={{ color: 'var(--fresh-orange)' }}>₹{food.price}</strong>
                  </div>
                  <p style={{ color: 'var(--muted)', flex: 1, marginBottom: '12px' }}>{food.description}</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!food.availability}
                    onClick={() => addToCart(food)}
                  >
                    {food.availability ? 'Add to Cart' : 'Unavailable'}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="card">
            <h2 className="section-title">Your Cart</h2>
            {cartItems.length === 0 ? (
              <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>Cart is empty.</p>
            ) : (
              cartItems.map((item) => (
                <div className="summary-row" key={item.foodId}>
                  <span>{item.foodName}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button type="button" className="qty-btn" onClick={() => updateQty(item.foodId, -1)}>-</button>
                    <strong>{item.quantity}</strong>
                    <button type="button" className="qty-btn" onClick={() => updateQty(item.foodId, 1)}>+</button>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                </div>
              ))
            )}
            <div className="summary-total">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>

            <form onSubmit={handlePlaceOrder}>
              <div className="form-group">
                <label htmlFor="phone">Phone Number (10 digits)</label>
                <input
                  id="phone"
                  className="form-input"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  maxLength={10}
                  placeholder="9876543210"
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Placing Order...' : 'Place Order & Track Live'}
              </button>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default StudentDashboard;
