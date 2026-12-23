import { useEffect, useState } from 'react';
import OrderCard from '../components/OrderCard.jsx';
import { getOrdersApi, updateOrderStatusApi } from '../services/api.js';
import { useSocket } from '../context/SocketContext.jsx';

const ORDER_STATUSES = [
  'Order Placed',
  'Pending',
  'Preparing',
  'Ready for Pickup',
  'Completed',
  'Cancelled',
];

function AdminDashboard() {
  const { socket, soundEnabled, setSoundEnabled } = useSocket();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getOrdersApi()
      .then((res) => setOrders(res.data?.data || []))
      .catch(() => setError('Unable to load orders.'));
  }, []);

  // Listen for instant incoming orders and updates via Socket.IO
  useEffect(() => {
    if (!socket) return;

    const handleNewOrder = (order) => {
      setOrders((prev) => {
        if (prev.some((o) => o._id === order._id)) return prev;
        return [order, ...prev];
      });
    };

    const handleOrderUpdated = (updatedOrder) => {
      setOrders((prev) =>
        prev.map((o) => (o._id === updatedOrder._id ? updatedOrder : o))
      );
    };

    socket.on('new-order', handleNewOrder);
    socket.on('order-status-updated', handleOrderUpdated);

    return () => {
      socket.off('new-order', handleNewOrder);
      socket.off('order-status-updated', handleOrderUpdated);
    };
  }, [socket]);

  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      const res = await updateOrderStatusApi(orderId, orderStatus);
      const updated = res.data.data;
      setOrders((prev) => prev.map((o) => (o._id === updated._id ? updated : o)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order status.');
    }
  };

  const countBy = (status) => orders.filter((o) => o.orderStatus === status).length;

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div>
            <h1 className="section-title">Admin Real-Time Dashboard</h1>
            <p className="section-sub" style={{ marginBottom: 0 }}>
              Incoming student orders appear instantaneously via Socket.IO without refreshing.
            </p>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer', background: 'var(--white)', padding: '8px 14px', borderRadius: '10px', border: '1px solid var(--border)' }}>
            <input type="checkbox" checked={soundEnabled} onChange={(e) => setSoundEnabled(e.target.checked)} />
            Notification Sound
          </label>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="stats-grid">
          <div className="stat-card"><span>Total Orders</span><strong>{orders.length}</strong></div>
          <div className="stat-card"><span>New (Order Placed)</span><strong>{countBy('Order Placed')}</strong></div>
          <div className="stat-card"><span>Pending</span><strong>{countBy('Pending')}</strong></div>
          <div className="stat-card"><span>Preparing</span><strong>{countBy('Preparing')}</strong></div>
          <div className="stat-card"><span>Ready for Pickup</span><strong>{countBy('Ready for Pickup')}</strong></div>
          <div className="stat-card"><span>Completed</span><strong>{countBy('Completed')}</strong></div>
        </div>

        <div style={{ display: 'grid', gap: '16px' }}>
          {orders.length === 0 ? (
            <div className="card"><p>Waiting for incoming student orders...</p></div>
          ) : (
            orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                isAdmin
                statuses={ORDER_STATUSES}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;
