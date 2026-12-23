function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image || '/images/idli.png'} alt={item.foodName} />

      <div>
        <h3 style={{ color: 'var(--forest-green)', fontSize: '14pt' }}>
          {item.foodName}
        </h3>
        <p style={{ color: 'var(--muted)' }}>
          {item.category} • ₹{item.price} each
        </p>
        <div className="qty-controls">
          <button
            type="button"
            className="qty-btn"
            onClick={() => onDecrease(item.foodId)}
            aria-label={`Decrease quantity of ${item.foodName}`}
          >
            -
          </button>
          <span style={{ fontWeight: 'bold', minWidth: '24px', textAlign: 'center' }}>
            {item.quantity}
          </span>
          <button
            type="button"
            className="qty-btn"
            onClick={() => onIncrease(item.foodId)}
            aria-label={`Increase quantity of ${item.foodName}`}
          >
            +
          </button>
          <button
            type="button"
            className="btn btn-danger"
            style={{ marginLeft: '10px' }}
            onClick={() => onRemove(item.foodId)}
          >
            Remove
          </button>
        </div>
      </div>

      <div style={{ fontWeight: 'bold', color: 'var(--fresh-orange)', fontSize: '13pt' }}>
        ₹{item.price * item.quantity}
      </div>
    </div>
  );
}

export default CartItem;
