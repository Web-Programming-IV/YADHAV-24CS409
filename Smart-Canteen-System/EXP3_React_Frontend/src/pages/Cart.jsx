import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import { useCart } from '../context/CartContext.jsx';

function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, subtotal } =
    useCart();
  const navigate = useNavigate();

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">My Shopping Cart</h1>
        <p className="section-subtitle">
          Review your selected dishes before proceeding to checkout.
        </p>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <h3>Your cart is empty</h3>
            <p style={{ marginBottom: '18px' }}>
              Explore the FreshBite menu to add your favourite meals.
            </p>
            <Link to="/menu" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="two-col">
            <div className="panel">
              {cartItems.map((item) => (
                <CartItem
                  key={item.foodId}
                  item={item}
                  onIncrease={increaseQty}
                  onDecrease={decreaseQty}
                  onRemove={removeFromCart}
                />
              ))}
              <div style={{ marginTop: '18px' }}>
                <Link to="/menu" className="btn btn-outline">
                  Continue Shopping
                </Link>
              </div>
            </div>

            <OrderSummary
              items={cartItems}
              subtotal={subtotal}
              actionLabel="Proceed to Checkout"
              onAction={() => navigate('/checkout')}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
