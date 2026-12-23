import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/profile';

  const [email, setEmail] = useState(
    () => localStorage.getItem('freshbite_exp4_email') || ''
  );
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem('freshbite_exp4_email'))
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email address and password.');
      return;
    }

    setLoading(true);
    try {
      const data = await login({ email: email.trim(), password, rememberMe });
      if (rememberMe) {
        localStorage.setItem('freshbite_exp4_email', email.trim());
      } else {
        localStorage.removeItem('freshbite_exp4_email');
      }

      if (data.user.role === 'Admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <aside className="auth-visual">
        <div>
          <div className="brand">
            <span className="brand-badge">FB</span>
            <div>
              <div className="brand-title">FreshBite</div>
              <div className="brand-sub">Smart Canteen</div>
            </div>
          </div>
        </div>
        <img src="/images/hero-indian-food.png" alt="FreshBite Indian food spread" />
        <div>
          <h2 style={{ fontSize: '18pt', marginBottom: '6px' }}>Secure Campus Ordering</h2>
          <p style={{ color: '#dce5df' }}>
            Protected with bcrypt password hashing and HTTP-only JWT session cookies.
          </p>
        </div>
      </aside>

      <section className="auth-form-pane">
        <h1>Login to FreshBite</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>
          Sign in with your registered Customer or Admin account.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="student@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-pw"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Login'}
          </button>
        </form>

        <p style={{ marginTop: '18px', textAlign: 'center', color: 'var(--muted)' }}>
          New student?{' '}
          <Link to="/register" style={{ color: 'var(--fresh-orange)', fontWeight: 'bold', textDecoration: 'underline' }}>
            Create an Account
          </Link>
        </p>
      </section>
    </div>
  );
}

export default Login;
