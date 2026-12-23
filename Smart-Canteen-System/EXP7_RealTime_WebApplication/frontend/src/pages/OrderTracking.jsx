import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import OrderTracker from '../components/OrderTracker.jsx';
import { getOrderByIdApi } from '../services/api.js';
import { useSocket } from '../context/SocketContext.jsx';

function OrderTracking() {
  const { orderId } = useParams();
  const { socket, connected, joinOrderRoom } = useSocket();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getOrderByIdApi(orderId)
      .then((res) => setOrder(res.data?.data || null))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load order details.'));
  }, [orderId]);

  // Join the specific order room and listen for live updates
  useEffect(() => {
    if (!socket || !connected || !orderId) return;

    joinOrderRoom(orderId);

    const handleUpdated = (updatedOrder) => {
      if (updatedOrder._id === orderId) {
        setOrder(updatedOrder);
      }
    };

    socket.on('order-status-updated', handleUpdated);
    return () => {
      socket.off('order-status-updated', handleUpdated);
    };
  }, [socket, connected, orderId, joinOrderRoom]);

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <div>
            <h1 className="section-title">Live Order Tracking</h1>
            <p className="section-sub" style={{ marginBottom: 0 }}>
              Real-time updates via Socket.IO room <code>order:{orderId}</code>
            </p>
          </div>
          <Link to="/live-orders" className="btn btn-outline">Back to Live Orders</Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {!order && !error && <p>Loading order...</p>}

        {order && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '22px' }}>
              <div>
                <strong>Order ID:</strong> {order._id}<br />
                <strong>Customer:</strong> {order.customerName}<br />
                <span style={{ color: 'var(--muted)' }}>
                  Placed on {new Date(order.createdAt).toLocaleString()}
                </span>
              </div>
              <span className={`status-badge status-${order.orderStatus.replace(/\s+/g, '-')}`}>
                {order.orderStatus}
              </span>
            </div>

            <OrderTracker currentStatus={order.orderStatus} />

            <h3 style={{ color: 'var(--forest-green)', margin: '26px 0 10px' }}>
              Ordered Food Items
            </h3>
            <ul style={{ marginLeft: '20px', marginBottom: '14px' }}>
              {order.items.map((item, idx) => (
                <li key={idx}>
                  {item.foodName} × {item.quantity} — ₹{item.subtotal}
                </li>
              ))}
            </ul>
            <p style={{ fontSize: '14pt', fontWeight: 'bold', color: 'var(--forest-green)' }}>
              Total Amount: ₹{order.totalAmount}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default OrderTracking;
