import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchOrders } from '../services/api.js';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetchOrders();
        setOrders(res.data?.data || []);
      } catch {
        setError(
          'Unable to fetch orders from GET http://localhost:5000/api/orders. Please ensure the EXP2 backend server is running.'
        );
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">My Orders</h1>
        <p className="section-subtitle">
          View your placed canteen orders, itemized totals, and current status.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <h3>No orders found yet</h3>
            <p style={{ marginBottom: '18px' }}>
              Place your first FreshBite order to see it here.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article className="order-card" key={order._id}>
                <div className="order-header">
                  <div>
                    <strong>Order ID:</strong> {order._id}
                    <br />
                    <span style={{ color: 'var(--muted)' }}>
                      {new Date(order.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <span className={`status-badge status-${order.orderStatus}`}>
                    {order.orderStatus}
                  </span>
                </div>

                <p>
                  <strong>Customer:</strong> {order.customerName} (
                  {order.customerEmail} | {order.phoneNumber})
                </p>

                <ul style={{ margin: '10px 0 12px 20px' }}>
                  {order.items.map((item, idx) => (
                    <li key={`${order._id}-${idx}`}>
                      {item.foodName} × {item.quantity} — ₹
                      {item.subtotal || item.price * item.quantity}
                    </li>
                  ))}
                </ul>

                <p style={{ fontWeight: 'bold', color: 'var(--forest-green)' }}>
                  Total Amount: ₹{order.totalAmount}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyOrders;
