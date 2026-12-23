# Experiment 3 – Building the Frontend with React

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** Times New Roman, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified body text, 1.5 line spacing, 6 pt paragraph spacing after, A4 paper, 1-inch margins.

---

## 1. Experiment Number and Title
- **Experiment Number:** 3
- **Title:** Building the Frontend with React

## 2. Aim
To develop an interactive, responsive Smart Canteen frontend using React functional components, props, `useState`, `useEffect`, React Router DOM, Context API, and Axios connected to the Experiment 2 REST APIs.

## 3. Software Requirements
- Node.js (v18+) & npm
- Running `EXP2_REST_API` backend on port 5000 (with MongoDB)
- Web browser & Visual Studio Code

## 4. Technologies Used
- React.js 18 & Vite
- React Router DOM v6
- Axios
- CSS (responsive Grid/Flexbox with FreshBite palette and Times New Roman)

## 5. Explanation of Concepts
- **Reusable Functional Components:** `Navbar`, `Footer`, `FoodCard`, `CategoryFilter`, `SearchBar`, `CartItem`, `OrderSummary`.
- **Context API + `localStorage`:** `CartContext` persists cart items across page refreshes.
- **Client-Side Routing:** Switches seamlessly between `/`, `/menu`, `/cart`, `/checkout`, and `/orders`.
- **API Integration:** Fetches menu from `GET /api/foods`, places orders via `POST /api/orders`, and displays orders from `GET /api/orders`.

## 6. Algorithm / Procedure
1. Create the Vite + React project and install `axios` and `react-router-dom`.
2. Configure `services/api.js` using `VITE_API_URL`.
3. Create `CartContext.jsx` to manage add, increment, decrement, remove, clear, subtotal, and `localStorage` persistence.
4. Build reusable UI components under `src/components/`.
5. Implement `Home`, `Menu`, `Cart`, `Checkout`, and `MyOrders` pages under `src/pages/`.
6. Connect routes in `App.jsx` and wrap the app with `BrowserRouter` and `CartProvider`.

## 7. Folder Structure
```text
EXP3_React_Frontend/
├── public/images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── FoodCard.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CartItem.jsx
│   │   └── OrderSummary.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── MyOrders.jsx
│   ├── context/CartContext.jsx
│   ├── services/api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── package.json
└── README.md
```

## 8. Important Source Files
- `src/context/CartContext.jsx` – Shopping cart state and `localStorage` sync.
- `src/pages/Home.jsx` – Hero banner, featured items, popular categories, and Why Choose FreshBite section.
- `src/pages/Menu.jsx` – Category filter (`All`, `Breakfast`, `Lunch`, `Dinner`, `Snacks`) and live search bar.
- `src/pages/Checkout.jsx` – Submits orders to `POST http://localhost:5000/api/orders`.
- `src/pages/MyOrders.jsx` – Lists orders returned by `GET http://localhost:5000/api/orders`.

## 9. Installation Steps
```powershell
cd EXP3_React_Frontend
copy .env.example .env
npm install
```

## 10. Execution Steps
- **Terminal 1 (Backend from EXP2 – Port 5000):**
  ```powershell
  cd EXP2_REST_API/backend
  npm start
  ```
- **Terminal 2 (Frontend EXP3 – Port 5173):**
  ```powershell
  cd EXP3_React_Frontend
  npm run dev
  ```

## 11. Testing Procedure
1. Open `http://localhost:5173` and verify the hero banner, featured foods, categories, and footer.
2. Navigate to **Menu**, test each category filter pill, and search for `"Dosa"` or `"Biryani"`.
3. Click **Add to Cart** on multiple items; confirm the cart badge increments in the Navbar.
4. Open **My Cart**, adjust quantities (`+` / `-`), remove an item, and refresh to verify `localStorage` persistence.
5. Proceed to **Checkout**, enter valid customer details and a 10-digit phone number, and place the order.
6. Confirm the new order appears on the **My Orders** page.
7. Test responsive layout at desktop, tablet, and mobile viewport widths.

## 12. Expected Output
- **Figure 3.1:** FreshBite Home page with hero banner and featured items.
- **Figure 3.2:** Menu page with search and category filtering.
- **Figure 3.3:** Shopping cart and order checkout confirmation.

## 13. Result
The responsive React frontend for FreshBite Smart Canteen was implemented with reusable components, React Router navigation, persistent shopping cart state, and Axios REST API integration. Live data loading and checkout submission require the EXP2 backend and MongoDB to be running.
