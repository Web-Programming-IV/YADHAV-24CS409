import { Link } from 'react-router-dom';

function OrderCard({ order, isAdmin = false, onStatusChange, statuses = [] }) {
  const statusClass = order.orderStatus.replace(/\s+/g, '-');

  return (
    <article className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        <div>
          <strong>Order ID:</strong> {order._id}
          <br />
          <span style={{ color: 'var(--muted)' }}>
            {new Date(order.createdAt).toLocaleString()}
          </span>
        </div>
        <span className={`status-badge status-${statusClass}`}>
          {order.orderStatus}
        </span>
      </div>

      <p>
        <strong>Customer:</strong> {order.customerName} ({order.customerEmail} | {order.phoneNumber})
      </p>

      <ul style={{ margin: '10px 0 12px 20px' }}>
        {order.items.map((item, idx) => (
          <li key={idx}>
            {item.foodName} × {item.quantity} — ₹{item.subtotal}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <strong style={{ color: 'var(--forest-green)' }}>
          Total Amount: ₹{order.totalAmount}
        </strong>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          {isAdmin && onStatusChange && (
            <select
              className="form-input"
              style={{ width: 'auto', minWidth: '185px' }}
              value={order.orderStatus}
              onChange={(e) => onStatusChange(order._id, e.target.value)}
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          )}
          <Link to={`/track/${order._id}`} className="btn btn-outline">
            Track Live
          </Link>
        </div>
      </div>
    </article>
  );
}

export default OrderCard;
