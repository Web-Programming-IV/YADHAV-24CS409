# Experiment 7 – Real-Time Web Application using WebSockets

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** Times New Roman, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified body text, 1.5 line spacing, 6 pt paragraph spacing after, A4 paper, 1-inch margins.

---

## 1. Experiment Number and Title
- **Experiment Number:** 7
- **Title:** Real-Time Web Application using WebSockets and Socket.IO

## 2. Aim
To develop a real-time Smart Canteen Management System using WebSockets (`socket.io` and `socket.io-client`) enabling instant bi-directional communication between students and canteen admins without refreshing the browser.

## 3. Software Requirements
- Node.js (v18+) & npm
- MongoDB Community Server or MongoDB Atlas
- Two browser windows (or normal + incognito) to test Student & Admin simultaneously

## 4. Technologies Used
- **Backend:** Express.js, Node.js `http.Server`, `socket.io`, Mongoose, `jsonwebtoken`, `bcryptjs`, `cookie-parser`, `cors`, `dotenv`
- **Frontend:** React.js 18, Vite, React Router DOM, Axios, `socket.io-client`, Web Audio API (optional notification sound)

## 5. Real-Time Architecture
```text
Student Dashboard                    Admin Dashboard
      │                                     │
      └────── Authenticated WebSocket ──────┘
                        │
                 Socket.IO Server
          (socketAuth JWT Verification)
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
   admin-room     user:<userId>   order:<orderId>
```

## 6. Socket.IO Events Implemented
| Event | Direction | Purpose |
|---|---|---|
| `connection` | Client → Server | Establishes JWT-authenticated WebSocket connection |
| `disconnect` | Both | Cleans up disconnected client state |
| `join-order-room` | Client → Server | Joins `order:<orderId>` after verifying ownership or Admin role |
| `new-order` | Server → Admin room | Instantly adds newly placed order to Admin Dashboard |
| `order-status-updated` | Server → Order/User/Admin | Updates Student tracker and Admin counts live |
| `order-notification` | Server → Targeted room | Triggers live toast popups, notification bell count, and optional beep |

## 7. Order Tracking Stages
`Order Placed` → `Pending` → `Preparing` → `Ready for Pickup` → `Completed` *(plus `Cancelled`)*

## 8. Folder Structure
```text
EXP7_RealTime_WebApplication/
├── frontend/
│   ├── public/images/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── OrderCard.jsx
│   │   │   ├── OrderTracker.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── LiveOrders.jsx
│   │   │   └── OrderTracking.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── SocketContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── config/db.js
│   ├── sockets/socketHandler.js
│   ├── models/{User,Food,Order}.js
│   ├── controllers/{auth,food,order}Controller.js
│   ├── routes/{auth,food,order}Routes.js
│   ├── middleware/{authMiddleware,socketAuth,errorMiddleware}.js
│   ├── seed.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── README.md
```

## 9. Installation Steps
**Terminal 1 (Backend):**
```powershell
cd EXP7_RealTime_WebApplication/backend
copy .env.example .env
# Set JWT_SECRET, MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD in .env
npm install
npm run seed
```

**Terminal 2 (Frontend):**
```powershell
cd EXP7_RealTime_WebApplication/frontend
copy .env.example .env
npm install
```

## 10. Execution Steps
- **Terminal 1 (Backend + Socket.IO – Port 5000):** `npm start`
- **Terminal 2 (Frontend – Port 5173):** `npm run dev`

## 11. Testing Procedure
1. Open Window A (normal browser) and log in as **Admin** (`/admin`). Confirm the navbar displays the green **Live** indicator.
2. Open Window B (incognito window) and register/log in as a **Student** (`/student`). Confirm **Live** indicator.
3. Add food items in Window B, enter a 10-digit phone number, and click **Place Order & Track Live**.
4. Verify Window A (Admin) receives the new order **instantly without refreshing**, updates stat cards, shows a toast notification, and plays the optional beep.
5. In Window A, change order status from `Order Placed` → `Preparing` → `Ready for Pickup` → `Completed`.
6. Verify Window B's **Live Order Tracking** stepper and toast notifications update instantaneously.
7. Refresh Window B and confirm the latest persisted status loads from MongoDB.
8. Attempt to connect a Socket.IO client without a JWT cookie/token → confirm `socketAuth` rejects the connection with `Unauthorized`.

## 12. Expected Output
- **Figure 7.1:** Admin Real-Time Dashboard displaying live incoming order counts and notification toast.
- **Figure 7.2:** Student Live Order Tracking page highlighting `Preparing` / `Ready for Pickup` in real time.

## 13. Result
The real-time Smart Canteen web application using Socket.IO and JWT-authenticated WebSocket rooms was implemented, including live order placement broadcasts, order-specific tracking rooms, real-time notifications, optional audio alert, and MongoDB status persistence. Live multi-client verification requires a running MongoDB server and configured `.env` values.
