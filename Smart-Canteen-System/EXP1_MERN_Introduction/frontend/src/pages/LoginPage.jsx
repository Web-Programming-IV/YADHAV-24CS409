import { useState } from 'react';
import Login from '../components/Login.jsx';

/**
 * Split-Screen LoginPage (Experiment 1)
 * Left Section: Brand logo, attractive Indian food image, heading & subtitle.
 * Right Section: Welcome Back login card.
 */
function LoginPage({ onLoginSuccess }) {
  const [signupInfo, setSignupInfo] = useState(false);

  return (
    <main className="login-page">
      <section className="login-hero">
        <div className="brand-mark">
          <span className="brand-icon">FB</span>
          <div className="brand-text">
            <h1>FreshBite</h1>
            <span>Smart Canteen</span>
          </div>
        </div>

        <div className="hero-image-card">
          <img
            src="/images/hero-indian-food.png"
            alt="Fresh Indian canteen dishes including dosa, idli, and poori"
          />
        </div>

        <div className="hero-copy">
          <h2>Fresh Food, Happy Mood!</h2>
          <p>Your favourite campus meals, just a click away.</p>
        </div>
      </section>

      <section className="login-form-side">
        <div style={{ width: '100%', maxWidth: '440px' }}>
          {signupInfo && (
            <div className="alert alert-success">
              Account registration with MongoDB &amp; bcrypt is implemented in{' '}
              <strong>Experiment 4 (JWT Authentication)</strong>. Enter any
              valid email and password below to explore the EXP1 demo homepage.
            </div>
          )}
          <Login
            onLoginSuccess={onLoginSuccess}
            onShowSignupNote={() => setSignupInfo(true)}
          />
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
