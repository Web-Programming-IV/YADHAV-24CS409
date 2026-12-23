import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login({ email: email.trim(), password });
      navigate(data.user.role === 'Admin' ? '/admin' : '/student', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '480px' }}>
        <form className="card" onSubmit={handleSubmit}>
          <h1 className="section-title">FreshBite Real-Time Login</h1>
          <p className="section-sub">Sign in to establish your authenticated WebSocket session.</p>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input id="email" type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Connecting...' : 'Login'}
          </button>
          <p style={{ marginTop: '14px', textAlign: 'center' }}>
            New student? <Link to="/register" style={{ color: 'var(--fresh-orange)', fontWeight: 'bold' }}>Register</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default Login;
