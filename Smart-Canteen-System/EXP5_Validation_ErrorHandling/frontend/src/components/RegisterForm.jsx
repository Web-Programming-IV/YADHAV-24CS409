import { useState } from 'react';
import FormInput from './FormInput.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import SuccessMessage from './SuccessMessage.jsx';
import LoadingButton from './LoadingButton.jsx';
import {
  extractApiError,
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
  validateRegisterForm,
} from '../utils/validation.js';
import { registerApi } from '../services/api.js';

const INITIAL_STATE = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function RegisterForm() {
  const [values, setValues] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const validateSingleField = (name, value, nextValues) => {
    switch (name) {
      case 'fullName':
        return validateFullName(value);
      case 'email':
        return validateEmail(value);
      case 'password':
        return validatePassword(value, { strict: true });
      case 'confirmPassword':
        return validateConfirmPassword(nextValues.password, value);
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setApiError('');
    setSuccessMsg('');

    const fieldError = validateSingleField(name, value, nextValues);
    setErrors((prev) => {
      const updated = { ...prev, [name]: fieldError };
      // Re-validate confirm password whenever password changes
      if (name === 'password' && nextValues.confirmPassword) {
        updated.confirmPassword = validateConfirmPassword(
          value,
          nextValues.confirmPassword
        );
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');

    const validationErrors = validateRegisterForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const res = await registerApi({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
      setSuccessMsg(
        res.data?.message || 'Registration successful! Your account has been created.'
      );
      setValues(INITIAL_STATE);
      setErrors({});
    } catch (error) {
      setApiError(extractApiError(error, 'Registration failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">Student Registration Form</h2>
      <p className="card-sub">
        Real-time validation with strict password rules and duplicate-email handling.
      </p>

      <ErrorMessage message={apiError} />
      <SuccessMessage message={successMsg} />

      <FormInput
        id="reg-fullName"
        name="fullName"
        label="Full Name"
        value={values.fullName}
        onChange={handleChange}
        error={errors.fullName}
        placeholder="e.g., Arjun Kumar"
        required
      />

      <FormInput
        id="reg-email"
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
        id="reg-password"
        name="password"
        type="password"
        label="Password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        placeholder="Min 8 chars, uppercase, lowercase & number"
        required
      />

      <FormInput
        id="reg-confirmPassword"
        name="confirmPassword"
        type="password"
        label="Confirm Password"
        value={values.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        placeholder="Re-enter your password"
        required
      />

      <LoadingButton loading={loading} loadingText="Registering..." style={{ width: '100%' }}>
        Create Account
      </LoadingButton>
    </form>
  );
}

export default RegisterForm;
