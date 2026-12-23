function OrderSummary({ items, subtotal, actionLabel, onAction, disabled }) {
  return (
    <aside className="panel">
      <h3 className="section-title" style={{ marginBottom: '14px' }}>
        Order Summary
      </h3>

      {items.map((item) => (
        <div className="summary-row" key={item.foodId}>
          <span>
            {item.foodName} × {item.quantity}
          </span>
          <span>₹{item.price * item.quantity}</span>
        </div>
      ))}

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal}</span>
      </div>
      <div className="summary-row">
        <span>Canteen Service Fee</span>
        <span>₹0</span>
      </div>
      <div className="summary-total">
        <span>Total Amount</span>
        <span>₹{subtotal}</span>
      </div>

      {onAction && (
        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%' }}
          onClick={onAction}
          disabled={disabled}
        >
          {actionLabel}
        </button>
      )}
    </aside>
  );
}

export default OrderSummary;
