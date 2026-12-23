import { useEffect, useState } from 'react';
import LoginPage from './pages/LoginPage.jsx';

/**
 * Main App Component (Experiment 1)
 * Displays the Split-Screen Login page, and after demonstration login
 * connects to the Express backend to display server status and sample foods.
 */
function App() {
  const [user, setUser] = useState(null);
  const [foods, setFoods] = useState([]);
  const [serverStatus, setServerStatus] = useState(null);
  const [loadError, setLoadError] = useState('');

  const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    if (!user) return;

    const loadDashboardData = async () => {
      setLoadError('');
      try {
        const [healthRes, foodsRes] = await Promise.all([
          fetch(`${apiBaseUrl}/api/health`),
          fetch(`${apiBaseUrl}/api/foods`),
        ]);

        const healthData = await healthRes.json();
        const foodsData = await foodsRes.json();

        setServerStatus(healthData);
        if (foodsData.success) {
          setFoods(foodsData.data);
        }
      } catch {
        setLoadError(
          'Unable to fetch food items from the Express server at http://localhost:5000.'
        );
      }
    };

    loadDashboardData();
  }, [user, apiBaseUrl]);

  if (!user) {
    return <LoginPage onLoginSuccess={setUser} />;
  }

  return (
    <div className="app-wrapper">
      <header className="topbar">
        <div className="brand-mark">
          <span className="brand-icon">FB</span>
          <div className="brand-text">
            <h1>FreshBite</h1>
            <span>Smart Canteen – EXP1</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className="status-pill">Welcome, {user.name}</span>
          <button
            type="button"
            className="btn-logout"
            onClick={() => {
              setUser(null);
              setFoods([]);
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="home-container">
        <section className="welcome-banner">
          <div>
            <h2>Fresh Food, Happy Mood!</h2>
            <p>
              Connected React (Vite) frontend to Express.js &amp; Node.js backend
              on port 5000.
            </p>
          </div>
          <div className="server-badge">
            <strong>Backend:</strong>{' '}
            {serverStatus ? `${serverStatus.status} (${serverStatus.server})` : 'Checking...'}
            <br />
            <strong>MongoDB:</strong>{' '}
            {serverStatus ? serverStatus.database : 'Checking...'}
          </div>
        </section>

        {loadError && <div className="alert alert-error">{loadError}</div>}

        <h3 className="section-heading">Popular Campus Food Items</h3>
        <div className="food-grid">
          {foods.map((item) => (
            <article className="food-card" key={item.id}>
              <img src={item.image} alt={item.foodName} />
              <div className="food-card-body">
                <div className="food-card-header">
                  <h3>{item.foodName}</h3>
                  <span className="food-price">₹{item.price}</span>
                </div>
                <span className="food-category">{item.category}</span>
                <p className="food-desc">{item.description}</p>
                <div className="food-footer">
                  <span>{item.availability ? 'Available' : 'Sold Out'}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="site-footer">
        FreshBite – Smart Canteen Management System | Experiment 1: Introduction to MERN Stack
      </footer>
    </div>
  );
}

export default App;
