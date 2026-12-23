import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ marginBottom: '14px' }}>Your cart is currently empty.</p>
            <Link to="/menu" className="btn btn-primary">Explore Menu</Link>
          </div>
        ) : (
          <div className="two-col">
            <div className="card">
              {cartItems.map((item) => (
                <div className="cart-row" key={item.foodId}>
                  <img src={item.image} alt={item.foodName} />
                  <div>
                    <h3 style={{ color: 'var(--forest-green)' }}>{item.foodName}</h3>
                    <p style={{ color: 'var(--muted)' }}>₹{item.price} each</p>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '6px', alignItems: 'center' }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => decreaseQty(item.foodId)}>-</button>
                      <strong>{item.quantity}</strong>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => increaseQty(item.foodId)}>+</button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.foodId)}>Remove</button>
                    </div>
                  </div>
                  <strong style={{ color: 'var(--fresh-orange)' }}>₹{item.price * item.quantity}</strong>
                </div>
              ))}
            </div>
            <aside className="card">
              <h3 className="section-title">Summary</h3>
              {cartItems.map((i) => (
                <div className="summary-row" key={i.foodId}>
                  <span>{i.foodName} × {i.quantity}</span>
                  <span>₹{i.price * i.quantity}</span>
                </div>
              ))}
              <div className="summary-total">
                <span>Total</span>
                <span>₹{subtotal}</span>
              </div>
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
