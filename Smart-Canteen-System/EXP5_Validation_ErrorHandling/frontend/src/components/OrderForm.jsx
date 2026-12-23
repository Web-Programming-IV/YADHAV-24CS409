import { useEffect, useMemo, useState } from 'react';
import FormInput from './FormInput.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import SuccessMessage from './SuccessMessage.jsx';
import LoadingButton from './LoadingButton.jsx';
import {
  extractApiError,
  validateEmail,
  validateFoodSelection,
  validateFullName,
  validateOrderForm,
  validatePhoneNumber,
  validateQuantity,
} from '../utils/validation.js';
import { fetchFoodsApi, placeOrderApi } from '../services/api.js';

const FALLBACK_MENU = [
  { _id: 'demo-idli', foodName: 'Idli', price: 30 },
  { _id: 'demo-dosa', foodName: 'Dosa', price: 50 },
  { _id: 'demo-poori', foodName: 'Poori', price: 45 },
  { _id: 'demo-meals', foodName: 'Meals', price: 80 },
  { _id: 'demo-fried-rice', foodName: 'Fried Rice', price: 90 },
  { _id: 'demo-biryani', foodName: 'Chicken Biryani', price: 120 },
  { _id: 'demo-parotta', foodName: 'Parotta', price: 40 },
  { _id: 'demo-noodles', foodName: 'Veg Noodles', price: 70 },
];

const INITIAL_STATE = {
  customerName: '',
  customerEmail: '',
  phoneNumber: '',
  foodId: '',
  quantity: '1',
};

function OrderForm() {
  const [foods, setFoods] = useState(FALLBACK_MENU);
  const [usingFallback, setUsingFallback] = useState(false);
  const [values, setValues] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const res = await fetchFoodsApi();
        if (Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setFoods(res.data.data);
          setUsingFallback(false);
        }
      } catch {
        setUsingFallback(true);
      }
    };
    loadFoods();
  }, []);

  const selectedFood = useMemo(
    () => foods.find((f) => f._id === values.foodId) || null,
    [foods, values.foodId]
  );

  const totalAmount = useMemo(() => {
    const qty = Number(values.quantity);
    if (!selectedFood || !Number.isInteger(qty) || qty <= 0) return 0;
    return selectedFood.price * qty;
  }, [selectedFood, values.quantity]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setApiError('');
    setSuccessMsg('');

    let msg = '';
    if (name === 'customerName') msg = validateFullName(value);
    if (name === 'customerEmail') msg = validateEmail(value);
    if (name === 'phoneNumber') msg = validatePhoneNumber(value);
    if (name === 'foodId') msg = validateFoodSelection(value);
    if (name === 'quantity') msg = validateQuantity(value);

    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');

    const validationErrors = validateOrderForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const payload = {
        customerName: values.customerName.trim(),
        customerEmail: values.customerEmail.trim(),
        phoneNumber: values.phoneNumber.trim(),
        items: [{ foodId: values.foodId, quantity: Number(values.quantity) }],
      };

      const res = await placeOrderApi(payload);
      setSuccessMsg(
        `Order placed successfully! Order ID: ${res.data?.data?._id || 'Confirmed'} | Total: ₹${res.data?.data?.totalAmount ?? totalAmount}.`
      );
      setValues(INITIAL_STATE);
      setErrors({});
    } catch (error) {
      setApiError(extractApiError(error, 'Failed to place order.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">Food Order Form</h2>
      <p className="card-sub">
        Validates customer details, 10-digit phone number, food selection, and quantity.
      </p>

      {usingFallback && (
        <div className="alert alert-info">
          Backend menu API is currently unreachable; showing reference prices for validation testing.
          Submitting will test live network error handling against <code>POST /api/orders</code>.
        </div>
      )}

      <ErrorMessage message={apiError} />
      <SuccessMessage message={successMsg} />

      <FormInput
        id="order-name"
        name="customerName"
        label="Customer Name"
        value={values.customerName}
        onChange={handleChange}
        error={errors.customerName}
        placeholder="Enter your full name"
        required
      />

      <FormInput
        id="order-email"
        name="customerEmail"
        type="email"
        label="Email Address"
        value={values.customerEmail}
        onChange={handleChange}
        error={errors.customerEmail}
        placeholder="student@college.edu"
        required
      />

      <FormInput
        id="order-phone"
        name="phoneNumber"
        type="tel"
        label="Phone Number"
        value={values.phoneNumber}
        onChange={handleChange}
        error={errors.phoneNumber}
        placeholder="10-digit mobile number"
        maxLength={10}
        required
      />

      <div className="form-group">
        <label htmlFor="order-food">
          Food Item <span className="required-star">*</span>
        </label>
        <select
          id="order-food"
          name="foodId"
          value={values.foodId}
          onChange={handleChange}
          className={`form-input ${errors.foodId ? 'input-invalid' : ''}`}
          aria-invalid={Boolean(errors.foodId)}
        >
          <option value="">-- Select a food item --</option>
          {foods.map((food) => (
            <option key={food._id} value={food._id}>
              {food.foodName} — ₹{food.price}
            </option>
          ))}
        </select>
        {errors.foodId && (
          <p className="field-error" role="alert">
            {errors.foodId}
          </p>
        )}
      </div>

      <FormInput
        id="order-quantity"
        name="quantity"
        type="number"
        label="Quantity"
        min="1"
        value={values.quantity}
        onChange={handleChange}
        error={errors.quantity}
        required
      />

      <div className="total-box">
        <span>Calculated Total Amount:</span>
        <strong>₹{totalAmount}</strong>
      </div>

      <LoadingButton loading={loading} loadingText="Placing Order..." style={{ width: '100%' }}>
        Place Order
      </LoadingButton>
    </form>
  );
}

export default OrderForm;
