# Experiment 6 – Connecting Frontend with Backend (Full-Stack Application)

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** Times New Roman, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified body text, 1.5 line spacing, 6 pt paragraph spacing after, A4 paper, 1-inch margins.

---

## 1. Experiment Number and Title
- **Experiment Number:** 6
- **Title:** Connecting Frontend with Backend (Full-Stack Integration)

## 2. Aim
To integrate the React frontend with the Express.js/Node.js backend and MongoDB database to create a complete full-stack Smart Canteen Management System featuring Student and Admin dashboards, JWT authentication, menu CRUD, cart, checkout, and order management.

## 3. Software Requirements
- Node.js (v18+) & npm
- MongoDB Community Server or MongoDB Atlas
- Web browser & Visual Studio Code

## 4. Technologies Used
- **Frontend:** React.js 18, Vite, React Router DOM, Axios (`withCredentials: true`)
- **Backend:** Node.js, Express.js, Mongoose, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`
- **Database:** MongoDB

## 5. System Architecture
```text
Student / Admin
      │
      ▼
React Frontend (Vite, Port 5173)
      │  Axios HTTP Requests (withCredentials)
      ▼
Express.js REST APIs (Port 5000)
      │  JWT Auth & Role Authorization Middleware
      ▼
Node.js Backend Controllers
      │  Mongoose ODM
      ▼
MongoDB Database (Users, Foods, Orders)
```

## 6. Key Features Implemented
- **Student Module:** Registration, Login, Student Dashboard, Live Menu with Search & Category Filter, Shopping Cart (`localStorage`), Checkout (server-side total calculation from DB prices), Order History (`GET /api/orders` scoped to the logged-in student).
- **Admin Module:** Role-protected Admin Dashboard with sidebar navigation, overview stat cards (`Total Food Items`, `Total Orders`, `Pending Orders`, `Completed Orders`), Food Menu CRUD (Add / Edit / Delete), Order Management Table, and Order Status updates.
- **Backend Security:** Food mutations and order status updates require `Admin` role enforced on the server; students can only view their own orders.

## 7. Folder Structure
```text
EXP6_FullStack_Integration/
├── frontend/
│   ├── public/images/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── FoodCard.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── MyOrders.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── config/db.js
│   ├── models/{User,Food,Order}.js
│   ├── controllers/{auth,food,order}Controller.js
│   ├── routes/{auth,food,order}Routes.js
│   ├── middleware/{auth,error}Middleware.js
│   ├── seed.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── README.md
```

## 8. Installation Steps
**Terminal 1 (Backend):**
```powershell
cd EXP6_FullStack_Integration/backend
copy .env.example .env
# Set JWT_SECRET, MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD in .env
npm install
npm run seed
```

**Terminal 2 (Frontend):**
```powershell
cd EXP6_FullStack_Integration/frontend
copy .env.example .env
npm install
```

## 9. Execution Steps
- **Terminal 1 (Backend – Port 5000):** `npm start`
- **Terminal 2 (Frontend – Port 5173):** `npm run dev`

## 10. Testing Procedure
1. Register a student and confirm redirect to `/dashboard`.
2. Browse `/menu` and confirm all 8 seeded items load from MongoDB.
3. Add items to cart, open `/checkout`, enter a 10-digit phone number, and place an order.
4. Verify the order appears in `/orders` with the server-verified `totalAmount`.
5. Log in as the Admin account created via `seed.js`.
6. Open `/admin` → verify summary cards.
7. Add, edit, and delete a food item under **Manage Foods**.
8. Open **Manage Orders**, update an order status to `Preparing` → `Ready` → `Completed`.
9. Verify that logging in as a Student and attempting to open `/admin` shows `403 Admin Access Required`.

## 11. Expected Output
- **Figure 6.1:** Integrated Student Dashboard showing categories, featured meals, and recent orders.
- **Figure 6.2:** Admin Dashboard with sidebar navigation, summary cards, and food management table.
- **Figure 6.3:** Admin Order Management table with status dropdown controls.

## 12. Result
The complete full-stack FreshBite Smart Canteen application (`EXP6_FullStack_Integration`) integrates React, Axios, Express REST APIs, JWT authentication, and MongoDB with server-side price verification and role-based access control. Full end-to-end persistence testing requires a running MongoDB server and configured `.env` values.
