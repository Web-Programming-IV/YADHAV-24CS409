# Experiment 5 – Form Validation and Error Handling in React

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** Times New Roman, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified body text, 1.5 line spacing, 6 pt paragraph spacing after, A4 paper, 1-inch margins.

---

## 1. Experiment Number and Title
- **Experiment Number:** 5
- **Title:** Form Validation and Error Handling in React

## 2. Aim
To implement client-side real-time form validation, controlled components, accessible inline error messages, loading/success states, and safe API/network error handling in React.

## 3. Software Requirements
- Node.js (v18+) & npm
- Modern web browser & Visual Studio Code
- Optional: Running `EXP6_FullStack_Integration/backend` (or EXP2/EXP4) on port 5000 to test live API error & success responses

## 4. Technologies Used
- React.js 18 & Vite
- React Hooks (`useState`, `useEffect`, `useMemo`)
- React Router DOM
- Axios

## 5. Explanation of Concepts
- **Controlled Components:** React state is the single source of truth for every input value.
- **Real-Time Validation:** Every `onChange` event validates the edited field immediately, marks invalid inputs with red borders, and clears errors as soon as the user corrects the input.
- **Centralized API Error Mapping (`extractApiError`):** Translates network failures, timeouts, `400`, `401`, `403`, `404`, `409` (duplicate email), and `500` errors into clean messages without exposing passwords, JWT secrets, or stack traces.
- **Duplicate Submission Prevention:** `LoadingButton` displays a spinner and disables the button while a request is in flight.

## 6. Validation Rules Implemented
1. **Registration Form:**
   - Full Name: required, minimum 3 characters, valid name characters only.
   - Email: required, valid format.
   - Password: required, minimum 8 characters, at least 1 uppercase letter, 1 lowercase letter, and 1 number.
   - Confirm Password: required, must match password.
2. **Login Form:**
   - Email: required, valid format.
   - Password: required.
3. **Food Order Form:**
   - Customer Name: required, valid name characters.
   - Email: required, valid format.
   - Phone Number: required, exactly 10 digits.
   - Food Item: required selection.
   - Quantity: required integer greater than zero.
   - Automatically calculates total amount.

## 7. Folder Structure
```text
EXP5_Validation_ErrorHandling/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FormInput.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── SuccessMessage.jsx
│   │   │   ├── LoadingButton.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   └── OrderForm.jsx
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Checkout.jsx
│   │   ├── utils/validation.js
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
└── README.md
```

## 8. Important Source Files
- `src/utils/validation.js` – All field/form validators and `extractApiError`.
- `src/components/FormInput.jsx` – Accessible controlled input with red border and inline error message.
- `src/components/LoadingButton.jsx` – Prevents duplicate submissions with spinner feedback.
- `src/components/RegisterForm.jsx`, `LoginForm.jsx`, `OrderForm.jsx` – Full validated forms.

## 9. Installation Steps
```powershell
cd EXP5_Validation_ErrorHandling/frontend
copy .env.example .env
npm install
```

## 10. Execution Steps
**Terminal 1 (Frontend – Port 5173):**
```powershell
npm run dev
```
*(Optional Terminal 2: start `EXP6_FullStack_Integration/backend` on port 5000 to verify live API registration, login, and ordering.)*

## 11. Testing Procedure
1. Submit empty Registration form → verify red borders and error messages under all four fields.
2. Enter invalid email (`abc@`) → verify format error.
3. Enter short/weak password (`hello`) → verify length, uppercase, and number rules.
4. Enter mismatched Confirm Password → verify mismatch error clears when corrected.
5. Submit empty Login form → verify both required errors.
6. In **Order Form**, enter phone `12345` → verify 10-digit error.
7. Enter quantity `0` → verify positive integer error; select Dosa × 3 → verify total shows `₹150`.
8. Submit with backend stopped → verify friendly network error message without crashing.
9. Submit valid data with backend running → verify success banner and disabled button during submit.

## 12. Expected Output
- **Figure 5.1:** Registration form displaying real-time inline validation errors and red borders.
- **Figure 5.2:** Food Order form with automatic total calculation and validation feedback.
- **Figure 5.3:** Friendly network/API error alert displayed safely.

## 13. Result
Reusable validated React forms with real-time error feedback, loading states, success banners, and safe API error handling were implemented and built cleanly with Vite.
