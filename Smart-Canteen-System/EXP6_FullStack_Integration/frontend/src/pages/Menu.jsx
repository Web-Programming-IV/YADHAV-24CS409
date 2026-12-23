import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FoodCard from '../components/FoodCard.jsx';
import { getFoodsApi } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks'];

function Menu() {
  const [params, setParams] = useSearchParams();
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    getFoodsApi()
      .then((res) => setFoods(res.data?.data || []))
      .catch(() => setError('Unable to load foods from backend API.'));
  }, []);

  const filtered = useMemo(
    () =>
      foods.filter((f) => {
        const okCat = category === 'All' || f.category === category;
        const okSearch =
          !search.trim() || f.foodName.toLowerCase().includes(search.trim().toLowerCase());
        return okCat && okSearch;
      }),
    [foods, category, search]
  );

  const handleAdd = (food) => {
    addToCart(food);
    setToast(`${food.foodName} added to cart.`);
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Food Menu</h1>
        <p className="section-sub">Live menu items stored in MongoDB.</p>
        {toast && <div className="alert alert-success">{toast}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <div className="controls-bar">
          <div className="pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill ${category === cat ? 'active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setParams(cat === 'All' ? {} : { category: cat });
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            type="search"
            className="form-input"
            style={{ maxWidth: '300px' }}
            placeholder="Search menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="food-grid">
          {filtered.map((food) => (
            <FoodCard key={food._id} food={food} onAddToCart={handleAdd} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
