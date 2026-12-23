import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FoodCard from '../components/FoodCard.jsx';
import { fetchFoods } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';

const POPULAR_CATEGORIES = [
  { name: 'Breakfast', desc: 'Hot idli, crispy dosa, and fluffy poori to start your day.' },
  { name: 'Lunch', desc: 'Traditional South Indian meals and aromatic chicken biryani.' },
  { name: 'Dinner', desc: 'Freshly tossed fried rice and flaky layered parotta.' },
  { name: 'Snacks', desc: 'Quick evening bites including steaming veg noodles.' },
];

function Home() {
  const [featured, setFeatured] = useState([]);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const res = await fetchFoods();
        setFeatured((res.data?.data || []).slice(0, 4));
      } catch {
        setError(
          'Unable to load featured items from the backend API (http://localhost:5000/api/foods). Please ensure the EXP2 backend server is running.'
        );
      }
    };
    loadFeatured();
  }, []);

  const handleAdd = (food) => {
    addToCart(food);
    setToast(`${food.foodName} added to your cart.`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Delicious Food, Just a Click Away!</h1>
            <p>
              FreshBite brings your favourite hygienic, affordable campus meals
              straight to your fingertips. Browse the menu, place your order,
              and skip the long canteen queue.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary">
                Explore Menu
              </Link>
              <Link
                to="/orders"
                className="btn"
                style={{ backgroundColor: 'var(--white)', color: 'var(--forest-green)' }}
              >
                View My Orders
              </Link>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img
              src="/images/hero-indian-food.png"
              alt="FreshBite Indian canteen meal spread"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {toast && <div className="alert alert-success">{toast}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          <h2 className="section-title">Featured Food Items</h2>
          <p className="section-subtitle">
            Freshly fetched from MongoDB via GET /api/foods
          </p>

          {featured.length > 0 ? (
            <div className="food-grid">
              {featured.map((food) => (
                <FoodCard
                  key={food._id || food.foodName}
                  food={food}
                  onAddToCart={handleAdd}
                />
              ))}
            </div>
          ) : (
            !error && <p>Loading featured dishes...</p>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Popular Categories</h2>
          <p className="section-subtitle">
            Choose a category to jump straight into today&apos;s menu.
          </p>
          <div className="category-grid">
            {POPULAR_CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className="category-card"
                onClick={() => navigate(`/menu?category=${encodeURIComponent(cat.name)}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate(`/menu?category=${encodeURIComponent(cat.name)}`);
                  }
                }}
              >
                <h3>{cat.name}</h3>
                <p>{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Why Choose FreshBite?</h2>
          <p className="section-subtitle">
            Designed around college students&apos; daily schedules.
          </p>
          <div className="feature-grid">
            <div className="feature-card">
              <h3>Freshly Prepared</h3>
              <p>Cooked hygienically in small batches throughout the day.</p>
            </div>
            <div className="feature-card">
              <h3>Student-Friendly Prices</h3>
              <p>Affordable campus pricing starting from just ₹30 per plate.</p>
            </div>
            <div className="feature-card">
              <h3>Skip the Queue</h3>
              <p>Add items to your cart online and track order status easily.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
