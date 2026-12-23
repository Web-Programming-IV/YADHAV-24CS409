import { useState } from 'react';
import FormInput from './FormInput.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import SuccessMessage from './SuccessMessage.jsx';
import LoadingButton from './LoadingButton.jsx';
import {
  extractApiError,
  validateEmail,
  validateLoginForm,
  validatePassword,
} from '../utils/validation.js';
import { loginApi } from '../services/api.js';

function LoginForm() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setApiError('');
    setSuccessMsg('');

    const msg =
      name === 'email'
        ? validateEmail(value)
        : validatePassword(value, { strict: false });
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');

    const validationErrors = validateLoginForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const res = await loginApi({
        email: values.email.trim(),
        password: values.password,
      });
      setSuccessMsg(
        res.data?.message || `Login successful! Welcome back, ${res.data?.user?.fullName || 'Student'}.`
      );
      setValues({ email: '', password: '' });
      setErrors({});
    } catch (error) {
      setApiError(extractApiError(error, 'Login failed. Please check your credentials.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">Student Login Form</h2>
      <p className="card-sub">
        Validates credentials and handles unauthorized (401) and network errors.
      </p>

      <ErrorMessage message={apiError} />
      <SuccessMessage message={successMsg} />

      <FormInput
        id="login-email"
        name="email"
        type="email"
        label="Email Address"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="student@college.edu"
        required
      />

      <FormInput
        id="login-password"
        name="password"
        type="password"
        label="Password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        placeholder="Enter your password"
        required
      />

      <LoadingButton loading={loading} loadingText="Signing In..." style={{ width: '100%' }}>
        Login
      </LoadingButton>
    </form>
  );
}

export default LoginForm;
