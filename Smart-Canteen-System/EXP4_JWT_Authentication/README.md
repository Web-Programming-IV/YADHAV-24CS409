# Experiment 4 – User Authentication with JWT

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** Times New Roman, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified body text, 1.5 line spacing, 6 pt paragraph spacing after, A4 paper, 1-inch margins.

---

## 1. Experiment Number and Title
- **Experiment Number:** 4
- **Title:** User Authentication with JSON Web Tokens (JWT)

## 2. Aim
To implement secure user registration, login, logout, password hashing with `bcryptjs`, HTTP-only cookie JWT sessions, and role-based route protection (`Customer` and `Admin`).

## 3. Software Requirements
- Node.js (v18+) & npm
- MongoDB Community Server or MongoDB Atlas
- Postman
- Web browser & Visual Studio Code

## 4. Technologies Used
- **Backend:** Express.js, Mongoose, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`
- **Frontend:** React.js, Vite, React Router DOM, Axios (`withCredentials: true`)

## 5. Explanation of Concepts
- **Password Hashing (`bcryptjs`):** One-way salted hashes ensure plaintext passwords are never stored in MongoDB. The `User` model also sets `select: false` and deletes `password` in `toJSON()`.
- **HTTP-only Cookies vs. `localStorage`:** This experiment stores the signed JWT in an **HTTP-only, SameSite=Lax cookie** (`freshbite_token`) so client-side JavaScript cannot steal it via XSS attacks. *(If a lab uses `localStorage` instead, note that XSS scripts can read `localStorage` tokens directly.)*
- **Bearer Header Fallback:** Middleware also accepts `Authorization: Bearer <token>` headers for Postman testing.
- **Role-Based Authorization:** Public registration always assigns `role: "Customer"`. Admin accounts must be created via `seedAdmin.js` using `.env` variables.

## 6. Algorithm / Procedure
1. Create the `User` schema with pre-save bcrypt hashing hook and `comparePassword` method.
2. Implement `register`, `login`, `logout`, `profile`, and `admin` controllers.
3. Add `protect` (verifies token, handles missing/invalid/expired tokens) and `authorizeRoles('Admin')` middleware.
4. Build React `AuthContext.jsx` to restore sessions via `GET /api/auth/profile`.
5. Implement `ProtectedRoute.jsx` supporting both customer-authenticated and `adminOnly` routes.
6. Create `Login`, `Register`, `Profile`, and `AdminDashboard` pages.

## 7. Folder Structure
```text
EXP4_JWT_Authentication/
├── backend/
│   ├── config/db.js
│   ├── models/User.js
│   ├── controllers/authController.js
│   ├── routes/authRoutes.js
│   ├── middleware/authMiddleware.js
│   ├── seedAdmin.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/images/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
└── README.md
```

## 8. Authentication API Endpoints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Registers a Customer, hashes password, sets HTTP-only JWT cookie |
| `POST` | `/api/auth/login` | Public | Authenticates user and sets HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clears authentication cookie |
| `GET` | `/api/auth/profile` | Authenticated | Returns current user details |
| `GET` | `/api/auth/admin` | Admin only | Returns user counts and recent accounts |

## 9. Installation Steps
**Terminal 1 (Backend):**
```powershell
cd EXP4_JWT_Authentication/backend
copy .env.example .env
# Edit .env to set a strong JWT_SECRET and optional ADMIN_EMAIL/ADMIN_PASSWORD
npm install
npm run seed:admin
```

**Terminal 2 (Frontend):**
```powershell
cd EXP4_JWT_Authentication/frontend
copy .env.example .env
npm install
```

## 10. Execution Steps
- **Terminal 1 (Backend – Port 5000):** `npm start`
- **Terminal 2 (Frontend – Port 5173):** `npm run dev`

## 11. Testing Procedure
1. Register a new student at `/register`.
2. Inspect the `users` collection in MongoDB and verify the stored `password` is a bcrypt hash (`$2a$...`).
3. Log in with correct credentials and confirm redirection to `/profile`.
4. Test incorrect password → verify `401 Invalid email or password`.
5. Call `GET /api/auth/profile` in Postman without a cookie/token → expect `401`.
6. Send an invalid `Authorization: Bearer invalidtoken` header → expect `401 Invalid authentication token`.
7. Test with an expired token (temporarily set `JWT_EXPIRES_IN=1s`) → expect `401 Your session has expired`.
8. Log in as Customer and visit `/admin` (or `GET /api/auth/admin`) → expect `403 Access denied`.
9. Log in as Admin and verify `/admin` renders user statistics.
10. Click **Logout** and confirm `/profile` redirects back to `/login`.

## 12. Expected Output
- **Figure 4.1:** FreshBite JWT Login and Registration pages.
- **Figure 4.2:** Protected User Profile displaying account role.
- **Figure 4.3:** Admin Dashboard restricted to Admin role.

## 13. Result
Secure JWT authentication and role-based access control were implemented using `bcryptjs`, `jsonwebtoken`, HTTP-only cookies, Express middleware, and React protected routes. End-to-end login/register persistence requires a running MongoDB server and a configured `JWT_SECRET` in `backend/.env`.
