import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FoodCard from '../components/FoodCard.jsx';
import { getFoodsApi } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';

function Home() {
  const [foods, setFoods] = useState([]);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    getFoodsApi()
      .then((res) => setFoods((res.data?.data || []).slice(0, 4)))
      .catch(() => setError('Could not load menu from the backend API.'));
  }, []);

  const handleAdd = (food) => {
    addToCart(food);
    setToast(`${food.foodName} added to cart.`);
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Delicious Food, Just a Click Away!</h1>
            <p>
              FreshBite connects students and canteen staff through a complete
              full-stack MERN platform with secure JWT login, MongoDB menu
              management, and order tracking.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/menu" className="btn btn-primary">Explore Menu</Link>
              <Link
                to="/register"
                className="btn"
                style={{ background: 'var(--white)', color: 'var(--forest-green)' }}
              >
                Get Started
              </Link>
            </div>
          </div>
          <img src="/images/hero-indian-food.png" alt="FreshBite Indian food spread" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {toast && <div className="alert alert-success">{toast}</div>}
          {error && <div className="alert alert-error">{error}</div>}
          <h2 className="section-title">Featured Campus Meals</h2>
          <p className="section-sub">Loaded live from MongoDB via Express REST API.</p>
          <div className="food-grid">
            {foods.map((f) => (
              <FoodCard key={f._id} food={f} onAddToCart={handleAdd} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
