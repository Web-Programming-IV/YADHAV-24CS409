import { useEffect, useState } from 'react';
import { getOrdersApi } from '../services/api.js';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrdersApi()
      .then((res) => setOrders(res.data?.data || []))
      .catch(() => setError('Unable to load your order history.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">My Orders</h1>
        <p className="section-sub">Your personal order history stored securely in MongoDB.</p>
        {error && <div className="alert alert-error">{error}</div>}
        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="card"><p>No orders placed yet.</p></div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {orders.map((order) => (
              <article className="card" key={order._id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                  <div>
                    <strong>Order ID:</strong> {order._id}<br />
                    <span style={{ color: 'var(--muted)' }}>{new Date(order.createdAt).toLocaleString()}</span>
                  </div>
                  <span className={`status-badge status-${order.orderStatus}`}>{order.orderStatus}</span>
                </div>
                <ul style={{ marginLeft: '20px', marginBottom: '10px' }}>
                  {order.items.map((item, idx) => (
                    <li key={idx}>{item.foodName} × {item.quantity} — ₹{item.subtotal}</li>
                  ))}
                </ul>
                <strong>Total Amount: ₹{order.totalAmount}</strong>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyOrders;
