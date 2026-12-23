import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FoodCard from '../components/FoodCard.jsx';
import { fetchFoods } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks'];

function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const { addToCart } = useCart();

  useEffect(() => {
    const loadFoods = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetchFoods();
        setFoods(res.data?.data || []);
      } catch {
        setError(
          'Failed to connect to GET http://localhost:5000/api/foods. Make sure the EXP2 backend server and MongoDB are running.'
        );
      } finally {
        setLoading(false);
      }
    };
    loadFoods();
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesCategory =
        selectedCategory === 'All' || food.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        food.foodName.toLowerCase().includes(q) ||
        food.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [foods, selectedCategory, searchQuery]);

  const handleAddToCart = (food) => {
    addToCart(food);
    setToast(`${food.foodName} added to your cart.`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">FreshBite Canteen Menu</h1>
        <p className="section-subtitle">
          Browse our delicious campus dishes, filter by category, or search by name.
        </p>

        {toast && <div className="alert alert-success">{toast}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <div className="menu-controls">
          <CategoryFilter
            categories={CATEGORIES}
            selected={selectedCategory}
            onSelect={handleCategoryChange}
          />
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search Idli, Dosa, Biryani..."
          />
        </div>

        {loading ? (
          <p>Loading menu from backend...</p>
        ) : filteredFoods.length === 0 ? (
          <div className="empty-state">
            <h3>No food items found</h3>
            <p>
              {error
                ? 'Start the EXP2 REST API backend to load menu items.'
                : 'Try changing the selected category or search keyword.'}
            </p>
          </div>
        ) : (
          <div className="food-grid">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food._id || food.foodName}
                food={food}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Menu;
