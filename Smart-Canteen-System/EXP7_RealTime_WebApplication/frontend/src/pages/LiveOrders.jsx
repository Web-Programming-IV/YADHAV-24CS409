import { useEffect, useState } from 'react';
import OrderCard from '../components/OrderCard.jsx';
import { getOrdersApi } from '../services/api.js';
import { useSocket } from '../context/SocketContext.jsx';

function LiveOrders() {
  const { socket } = useSocket();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getOrdersApi()
      .then((res) => setOrders(res.data?.data || []))
      .catch(() => setError('Unable to load live orders.'));
  }, []);

  useEffect(() => {
    if (!socket) return;

    const handleUpdate = (updated) => {
      setOrders((prev) => {
        const exists = prev.some((o) => o._id === updated._id);
        return exists
          ? prev.map((o) => (o._id === updated._id ? updated : o))
          : [updated, ...prev];
      });
    };

    socket.on('order-status-updated', handleUpdate);
    socket.on('new-order', handleUpdate);
    return () => {
      socket.off('order-status-updated', handleUpdate);
      socket.off('new-order', handleUpdate);
    };
  }, [socket]);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Live Orders</h1>
        <p className="section-sub">Updates automatically in real time as statuses change.</p>
        {error && <div className="alert alert-error">{error}</div>}
        <div style={{ display: 'grid', gap: '16px' }}>
          {orders.length === 0 ? (
            <div className="card"><p>No live orders found.</p></div>
          ) : (
            orders.map((order) => <OrderCard key={order._id} order={order} />)
          )}
        </div>
      </div>
    </section>
  );
}

export default LiveOrders;
