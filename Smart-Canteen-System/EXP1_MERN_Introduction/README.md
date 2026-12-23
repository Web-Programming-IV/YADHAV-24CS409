# Experiment 1 – Introduction to MERN Stack

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** For printed/DOCX submission, format in **Times New Roman**, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified body text, 1.5 line spacing, 6 pt paragraph spacing after, A4 paper, 1-inch margins on all sides.

---

## 1. Experiment Number and Title
- **Experiment Number:** 1
- **Title:** Introduction to MERN Stack

## 2. Aim
To understand and develop a basic web application using MongoDB, Express.js, React.js, and Node.js with a split-screen FreshBite Smart Canteen login page connected to an Express.js backend on port 5000.

## 3. Software Requirements
- Node.js (v18 or later; tested with v25.2.1)
- npm (v9 or later; tested with v11.6.2)
- MongoDB Community Server or MongoDB Atlas (optional for demo-mode backend connectivity)
- Visual Studio Code (or any code editor)
- Modern Web Browser (Chrome / Edge / Firefox)

## 4. Technologies Used
- **MongoDB & Mongoose:** Database connectivity layer
- **Express.js & Node.js:** Backend HTTP server on port 5000
- **React.js & Vite:** Frontend user interface development
- **CSS:** FreshBite design theme (`#F5F0E6`, `#E97835`, `#263D32`, `#FFFFFF`, `#292929`) and `Times New Roman` typography

## 5. Explanation of Concepts
- **MERN Stack:** Combines MongoDB (database), Express.js (backend framework), React.js (frontend UI library), and Node.js (JavaScript runtime).
- **Split-Screen Login UI:** Presents branding and food photography on the left and the interactive login form on the right.
- **CORS:** Allows the Vite frontend (`http://localhost:5173`) to send requests to the Express backend (`http://localhost:5000`).
- **Scope Boundary:** Real JWT authentication is intentionally **excluded** from Experiment 1 and introduced in Experiment 4.

## 6. Algorithm / Procedure
1. Create separate `frontend/` and `backend/` folders inside `EXP1_MERN_Introduction/`.
2. Initialize the Express.js server with CORS, JSON parsing, and Mongoose database connection in `backend/config/db.js`.
3. Create `/api/health`, `/api/foods`, and `/api/demo-login` endpoints in `backend/server.js`.
4. Set up the React + Vite frontend with FreshBite theme styles in `src/index.css`.
5. Build `Login.jsx` with empty-field validation, email format validation, show/hide password toggle, Remember Me checkbox, and backend fetch call.
6. Build `LoginPage.jsx` with the split-screen layout and Indian food hero banner.
7. Display the campus food homepage (`Idli`, `Dosa`, `Poori`, `Meals`, `Fried Rice`) after demonstration login.

## 7. Folder Structure
```text
EXP1_MERN_Introduction/
├── frontend/
│   ├── public/images/
│   ├── src/
│   │   ├── components/
│   │   │   └── Login.jsx
│   │   ├── pages/
│   │   │   └── LoginPage.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── README.md
```

## 8. Important Source Files
- `backend/server.js` – Express server on port 5000 with `/api/health`, `/api/foods`, and `/api/demo-login`.
- `backend/config/db.js` – Mongoose connection configuration with safe demo-mode fallback warning.
- `frontend/src/components/Login.jsx` – Form state, basic validation, password visibility toggle, Remember Me.
- `frontend/src/pages/LoginPage.jsx` – Split-screen FreshBite branded login view.
- `frontend/src/App.jsx` – Connects to backend APIs and renders the 5 sample food items.

## 9. Installation Steps
Open two terminals:

**Terminal 1 (Backend):**
```powershell
cd EXP1_MERN_Introduction/backend
copy .env.example .env
npm install
```

**Terminal 2 (Frontend):**
```powershell
cd EXP1_MERN_Introduction/frontend
npm install
```

## 10. Execution Steps
- **Terminal 1 (Backend – Port 5000):**
  ```powershell
  npm start
  ```
- **Terminal 2 (Frontend – Port 5173):**
  ```powershell
  npm run dev
  ```
Open `http://localhost:5173` in your browser.

## 11. Testing Procedure
1. Submit the login form with empty fields and verify error messages appear.
2. Enter an invalid email (e.g., `student`) and confirm validation prevents submission.
3. Click **Show / Hide** next to the password field.
4. Enter a valid email and any password with **Remember Me** checked and click **Login**.
5. Verify the backend status pill (`OK (Express.js)`) and the 5 food cards (`Idli`, `Dosa`, `Poori`, `Meals`, `Fried Rice`).
6. Check `GET http://localhost:5000/api/health` in the browser or Postman.

## 12. Expected Output
- **Figure 1.1:** FreshBite split-screen login page with food image on the left and login form on the right.
- **Figure 1.2:** FreshBite homepage showing server status and five campus food items after demonstration login.

## 13. Result
The basic MERN Stack Smart Canteen application (`EXP1_MERN_Introduction`) was developed with separate React (Vite) frontend and Express.js/Node.js/Mongoose backend folders, featuring a responsive FreshBite split-screen login page and demonstration homepage. Live MongoDB persistence requires a running MongoDB server configured in `backend/.env`.
