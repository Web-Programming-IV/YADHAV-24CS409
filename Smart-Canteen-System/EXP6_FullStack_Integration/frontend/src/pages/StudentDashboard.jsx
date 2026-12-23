import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { getFoodsApi, getOrdersApi } from '../services/api.js';
import FoodCard from '../components/FoodCard.jsx';

function StudentDashboard() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    Promise.all([getFoodsApi(), getOrdersApi()])
      .then(([foodRes, orderRes]) => {
        setFoods((foodRes.data?.data || []).slice(0, 4));
        setOrders((orderRes.data?.data || []).slice(0, 3));
      })
      .catch(() => {});
  }, []);

  const handleAdd = (food) => {
    addToCart(food);
    setToast(`${food.foodName} added to cart.`);
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="card" style={{ background: 'var(--forest-green)', color: 'var(--white)', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '18pt' }}>Welcome, {user.fullName}!</h1>
          <p style={{ color: '#dce5df', margin: '6px 0 16px' }}>
            Ready for your next campus meal? Browse today&apos;s fresh menu or check your recent orders.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
            <Link to="/cart" className="btn" style={{ background: 'var(--white)', color: 'var(--forest-green)' }}>Open Cart</Link>
            <Link to="/orders" className="btn" style={{ background: 'rgba(255,255,255,0.16)', color: 'var(--white)' }}>My Orders</Link>
          </div>
        </div>

        {toast && <div className="alert alert-success">{toast}</div>}

        <h2 className="section-title">Popular Categories</h2>
        <div className="pills" style={{ marginBottom: '24px' }}>
          {['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map((cat) => (
            <Link key={cat} to={`/menu?category=${cat}`} className="pill">
              {cat}
            </Link>
          ))}
        </div>

        <h2 className="section-title">Featured Food Items</h2>
        <div className="food-grid" style={{ marginBottom: '28px' }}>
          {foods.map((food) => (
            <FoodCard key={food._id} food={food} onAddToCart={handleAdd} />
          ))}
        </div>

        <div className="card">
          <h2 className="section-title">Recent Orders</h2>
          {orders.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>You have not placed any orders yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td>{o._id.slice(-8)}</td>
                      <td>{o.items.map((i) => `${i.foodName} ×${i.quantity}`).join(', ')}</td>
                      <td>₹{o.totalAmount}</td>
                      <td><span className={`status-badge status-${o.orderStatus}`}>{o.orderStatus}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default StudentDashboard;
