/**
 * Validation & Error Message Utilities
 * Experiment 5 - FreshBite Smart Canteen
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[A-Za-z\s.'-]+$/;
const PHONE_REGEX = /^\d{10}$/;

export function validateFullName(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 3) return 'Full name must be at least 3 characters long.';
  if (!NAME_REGEX.test(trimmed)) {
    return 'Full name can contain only letters, spaces, dots, apostrophes, and hyphens.';
  }
  return '';
}

export function validateEmail(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(value, { strict = true } = {}) {
  const str = String(value || '');
  if (!str) return 'Password is required.';
  if (!strict) return '';
  if (str.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Z]/.test(str)) return 'Password must include at least one uppercase letter.';
  if (!/[a-z]/.test(str)) return 'Password must include at least one lowercase letter.';
  if (!/\d/.test(str)) return 'Password must include at least one number.';
  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
}

export function validatePhoneNumber(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Phone number is required.';
  if (!PHONE_REGEX.test(trimmed)) return 'Phone number must contain exactly 10 digits.';
  return '';
}

export function validateFoodSelection(value) {
  if (!value) return 'Please select a food item.';
  return '';
}

export function validateQuantity(value) {
  const num = Number(value);
  if (value === '' || value === null || value === undefined) {
    return 'Quantity is required.';
  }
  if (!Number.isInteger(num) || num <= 0) {
    return 'Quantity must be a whole number greater than zero.';
  }
  return '';
}

export function validateRegisterForm(values) {
  const errors = {
    fullName: validateFullName(values.fullName),
    email: validateEmail(values.email),
    password: validatePassword(values.password, { strict: true }),
    confirmPassword: validateConfirmPassword(values.password, values.confirmPassword),
  };
  return pruneEmptyErrors(errors);
}

export function validateLoginForm(values) {
  const errors = {
    email: validateEmail(values.email),
    password: validatePassword(values.password, { strict: false }),
  };
  return pruneEmptyErrors(errors);
}

export function validateOrderForm(values) {
  const errors = {
    customerName: validateFullName(values.customerName),
    customerEmail: validateEmail(values.customerEmail),
    phoneNumber: validatePhoneNumber(values.phoneNumber),
    foodId: validateFoodSelection(values.foodId),
    quantity: validateQuantity(values.quantity),
  };
  return pruneEmptyErrors(errors);
}

function pruneEmptyErrors(errorObj) {
  const result = {};
  Object.entries(errorObj).forEach(([key, msg]) => {
    if (msg) result[key] = msg;
  });
  return result;
}

/**
 * Safely map Axios / network / HTTP errors into clear, user-friendly messages
 * without leaking internal stack traces, secrets, or credentials.
 */
export function extractApiError(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback;

  // Network error (server unreachable / offline / CORS)
  if (!error.response) {
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. Please check your connection and try again.';
    }
    return 'Network error: Unable to reach the FreshBite backend server. Ensure the server is running on http://localhost:5000.';
  }

  const { status, data } = error.response;
  const serverMsg = data && typeof data.message === 'string' ? data.message : '';

  if (status === 400) return serverMsg || 'Invalid request data. Please check your inputs.';
  if (status === 401) return serverMsg || 'Unauthorized: Invalid email or password.';
  if (status === 403) return serverMsg || 'Access denied. You do not have permission for this action.';
  if (status === 404) return serverMsg || 'The requested resource was not found.';
  if (status === 409) return serverMsg || 'An account with this email already exists.';
  if (status >= 500) return 'Server error occurred. Please try again shortly.';

  return serverMsg || fallback;
}
