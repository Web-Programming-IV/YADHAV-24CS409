# FreshBite – Smart Canteen Management System (MERN Stack Lab)

A complete **Smart Canteen Management System** built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), **JWT Authentication**, and **Socket.IO Real-Time WebSockets**, organized into **seven standalone college Web Programming laboratory experiments** (`EXP1`–`EXP7`).

---

## 1. Project Introduction & Objectives
**FreshBite – Smart Canteen** simplifies campus food ordering for college students and canteen staff. Students can register, log in, browse the menu, search and filter dishes, manage a shopping cart, place orders, and track order status in real time. Admins can manage food items (CRUD), view incoming customer orders, and push instant order status updates.

### Common Design Theme
- **Brand:** FreshBite – Smart Canteen
- **Typography:** `Times New Roman` throughout UI and documentation (12 pt base, 14 pt section headings, 16–20 pt main headings)
- **Color Palette:** Warm Cream (`#F5F0E6`), Fresh Orange (`#E97835`), Forest Green (`#263D32`), White (`#FFFFFF`), Charcoal (`#292929`)

---

## 2. Main Features
1. User Registration & Login (bcrypt password hashing + HTTP-only JWT cookies)
2. Split-Screen Branded Login Interface (EXP1 & EXP4)
3. Student Dashboard & Admin Dashboard (EXP6 & EXP7)
4. Food Menu Management (Add / Edit / Delete)
5. Food Search & Category Filtering (`All`, `Breakfast`, `Lunch`, `Dinner`, `Snacks`)
6. Persistent Shopping Cart (`useState` + `localStorage`)
7. Online Order Placement with Server-Side Price Verification
8. Customer Order History (scoped to logged-in user)
9. Comprehensive Real-Time Form Validation & Error Handling
10. Real-Time Order Tracking & Live Status Notifications via Socket.IO

---

## 3. MERN Stack Architecture
```text
Browser (React.js + Vite)
        │
        ├── HTTP / REST (Axios + HTTP-only JWT Cookies) ──► Express.js + Node.js API (Port 5000)
        │                                                           │
        └── WebSockets (Socket.IO Client, EXP7) ─────────► Socket.IO Server (Authenticated Rooms)
                                                                    │
                                                                    ▼
                                                            MongoDB (Mongoose)
                                                         Users │ Foods │ Orders
```

---

## 4. The Seven Laboratory Experiments

| Folder | Experiment | Key Concepts |
|---|---|---|
| [`EXP1_MERN_Introduction`](./EXP1_MERN_Introduction/README.md) | Introduction to MERN Stack | Vite + React, Express server (port 5000), Mongoose setup, split-screen demo login, homepage |
| [`EXP2_REST_API`](./EXP2_REST_API/README.md) | Building REST APIs with Express.js & MongoDB | MVC architecture, Food & Order schemas, full CRUD APIs, error middleware, Postman guide |
| [`EXP3_React_Frontend`](./EXP3_React_Frontend/README.md) | Building the Frontend with React | Reusable components, props, hooks, React Router, CartContext, search/filter, checkout |
| [`EXP4_JWT_Authentication`](./EXP4_JWT_Authentication/README.md) | User Authentication with JWT | `bcryptjs`, `jsonwebtoken`, HTTP-only cookies, `ProtectedRoute`, Customer/Admin roles |
| [`EXP5_Validation_ErrorHandling`](./EXP5_Validation_ErrorHandling/README.md) | Form Validation & Error Handling | Controlled inputs, real-time validation, red error states, loading buttons, API error mapping |
| [`EXP6_FullStack_Integration`](./EXP6_FullStack_Integration/README.md) | Full-Stack Integration | Complete Student & Admin dashboards, server-side totals, food CRUD, role-protected orders |
| [`EXP7_RealTime_WebApplication`](./EXP7_RealTime_WebApplication/README.md) | Real-Time Web App (WebSockets) | Socket.IO server/client, JWT socket auth, order rooms, live tracker, toast & sound alerts |

---

## 5. Overall Folder Structure
```text
Smart-Canteen-System/
├── EXP1_MERN_Introduction/
│   ├── frontend/
│   ├── backend/
│   ├── Output_Images/        (EXP1_Output_1.png ... EXP1_Output_3.png)
│   ├── output/               (figure_1_1_login.png ... figure_1_3_server.png)
│   ├── EXP1_Report.pdf
│   └── README.md
├── EXP2_REST_API/
│   ├── backend/
│   ├── Output_Images/        (EXP2_Output_1.png ... EXP2_Output_5.png)
│   ├── output/               (figure_2_1_get_foods.png ... figure_2_5_mongodb_foods.png)
│   ├── EXP2_Report.pdf
│   └── README.md
├── EXP3_React_Frontend/
│   ├── Output_Images/        (EXP3_Output_1.png ... EXP3_Output_5.png)
│   ├── output/
│   ├── EXP3_Report.pdf
│   └── README.md
├── EXP4_JWT_Authentication/
│   ├── frontend/
│   ├── backend/
│   ├── Output_Images/        (EXP4_Output_1.png ... EXP4_Output_5.png)
│   ├── output/
│   ├── EXP4_Report.pdf
│   └── README.md
├── EXP5_Validation_ErrorHandling/
│   ├── frontend/
│   ├── Output_Images/        (EXP5_Output_1.png ... EXP5_Output_6.png)
│   ├── output/
│   ├── EXP5_Report.pdf
│   └── README.md
├── EXP6_FullStack_Integration/
│   ├── frontend/
│   ├── backend/
│   ├── Output_Images/        (EXP6_Output_1.png ... EXP6_Output_8.png)
│   ├── output/
│   ├── EXP6_Report.pdf
│   └── README.md
├── EXP7_RealTime_WebApplication/
│   ├── frontend/
│   ├── backend/
│   ├── Output_Images/        (EXP7_Output_1.png ... EXP7_Output_7.png)
│   ├── output/
│   ├── EXP7_Report.pdf
│   └── README.md
├── _local_db/                (zero-config local MongoDB runner)
├── README.md
└── .gitignore
```

---

## 6. Database Configuration
All backend experiments use `MONGO_URI` from their local `.env` file (copied from `.env.example`):
```env
MONGO_URI=mongodb://127.0.0.1:27017/freshbite_canteen
JWT_SECRET=replace_with_a_strong_random_secret_key
```
You can use either a local **MongoDB Community Server** or a **MongoDB Atlas** cloud cluster connection string. Never commit `.env` files with real credentials.

---

## 7. Quick Start (Running Any Experiment)
Because each experiment runs its backend on port `5000` and frontend on port `5173`, run **one experiment at a time** using two terminals:

1. **Terminal 1 (Backend):**
   ```powershell
   cd EXP6_FullStack_Integration/backend
   copy .env.example .env
   # Update MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD in .env
   npm install
   npm run seed
   npm start
   ```
2. **Terminal 2 (Frontend):**
   ```powershell
   cd EXP6_FullStack_Integration/frontend
   copy .env.example .env
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

For step-by-step instructions and test checklists tailored to each lab experiment, refer to the individual `README.md` inside each `EXP` folder.

---

## 8. Academic Documentation Format Guidelines
When transferring any experiment README into your college lab record (Word/PDF), apply:
- **Font:** Times New Roman
- **Sizes:** Experiment Title 16 pt bold; Main Headings 14 pt bold; Subheadings 12 pt bold; Body text 12 pt
- **Spacing:** 1.5 line spacing, 6 pt space after paragraphs
- **Layout:** A4 page size, 1-inch margins on all four sides, justified body text, left-aligned headings
- **Tables & Figures:** Clean black borders, bold headers, centered screenshots with numbered captions (e.g., `Figure 1.1`, `Figure 2.1`, `Figure 6.1`, `Figure 7.1`)

---

## 9. Generated Reports & Verification Status
All seven experiments (`EXP1`–`EXP7`) were executed against the live local MongoDB database (`_local_db`, `mongodb://127.0.0.1:27017/freshbite_canteen`). Real browser, API, MongoDB collection, and dual-session Socket.IO screenshots were captured and saved individually inside each experiment's `Output_Images/` (`EXP{n}_Output_{i}.png`) and `output/` (`figure_{n}_{i}_*.png`) folders.

Seven standalone A4 laboratory record PDFs were generated using **Times New Roman**, 16 pt bold titles, 14 pt bold section headings, 12 pt justified body text, 1.5 line spacing, 1-inch margins, `EX.NO` & `DATE` header boxes, source code listings, centered screenshots with figure captions, and `Result` sections:
- `EXP1_MERN_Introduction/EXP1_Report.pdf`
- `EXP2_REST_API/EXP2_Report.pdf`
- `EXP3_React_Frontend/EXP3_Report.pdf`
- `EXP4_JWT_Authentication/EXP4_Report.pdf`
- `EXP5_Validation_ErrorHandling/EXP5_Report.pdf`
- `EXP6_FullStack_Integration/EXP6_Report.pdf`
- `EXP7_RealTime_WebApplication/EXP7_Report.pdf`
