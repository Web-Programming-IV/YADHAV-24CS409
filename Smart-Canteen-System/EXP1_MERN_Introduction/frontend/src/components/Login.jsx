import { useState } from 'react';

/**
 * Login Component (Experiment 1)
 * Implements basic empty-field validation, show/hide password,
 * Remember Me checkbox, and demonstration login against Express backend.
 * NOTE: No real JWT authentication is used in Experiment 1.
 */
function Login({ onLoginSuccess, onShowSignupNote }) {
  const [email, setEmail] = useState(
    () => localStorage.getItem('freshbite_exp1_remember_email') || ''
  );
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem('freshbite_exp1_remember_email'))
  );
  const [errors, setErrors] = useState({});
  const [apiMessage, setApiMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiMessage('');

    if (!validate()) {
      return;
    }

    if (rememberMe) {
      localStorage.setItem('freshbite_exp1_remember_email', email.trim());
    } else {
      localStorage.removeItem('freshbite_exp1_remember_email');
    }

    setLoading(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/demo-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, rememberMe }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setApiMessage(data.message || 'Demonstration login failed.');
        return;
      }

      onLoginSuccess(data.user);
    } catch {
      // Allow college lab demonstration even if backend server is stopped briefly
      setApiMessage(
        'Could not reach backend at http://localhost:5000. Please start the Express server and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card">
      <h2>Welcome Back!</h2>
      <p className="login-subtitle">
        Sign in to FreshBite – Smart Canteen to explore today&apos;s campus menu.
      </p>

      {apiMessage && <div className="alert alert-error">{apiMessage}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            className={`form-input ${errors.email ? 'invalid' : ''}`}
            placeholder="student@college.edu"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <div className="password-wrapper">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className={`form-input ${errors.password ? 'invalid' : ''}`}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
              }}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>

        <div className="form-options">
          <label className="remember-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember Me
          </label>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Signing In...' : 'Login'}
        </button>
      </form>

      <div className="signup-link-row">
        Don&apos;t have an account?{' '}
        <button type="button" className="link-btn" onClick={onShowSignupNote}>
          Sign Up
        </button>
      </div>

      <div className="demo-note">
        <strong>Lab Note (EXP1):</strong> This is a demonstration login using
        Express.js. Full JWT authentication is implemented in Experiment 4.
      </div>
    </div>
  );
}

export default Login;
