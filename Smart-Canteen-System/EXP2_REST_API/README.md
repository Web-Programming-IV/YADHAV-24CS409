# Experiment 2 – Building REST APIs with Express.js & MongoDB

**Project:** FreshBite – Smart Canteen Management System

> **Academic Formatting Note:** Format printed reports in **Times New Roman**, 16 pt bold title, 14 pt bold headings, 12 pt bold subheadings, 12 pt justified text, 1.5 line spacing, 6 pt space after paragraphs, A4 size, 1-inch margins.

---

## 1. Experiment Number and Title
- **Experiment Number:** 2
- **Title:** Building REST APIs with Express.js & MongoDB

## 2. Aim
To design and implement RESTful CRUD APIs using Express.js, Node.js, and MongoDB (Mongoose) following the MVC architecture for managing FreshBite food items and customer orders.

## 3. Software Requirements
- Node.js (v18+) & npm
- MongoDB Community Server or MongoDB Atlas
- Postman (or Thunder Client / curl)
- Visual Studio Code

## 4. Technologies Used
- **Node.js & Express.js:** REST API routing and middleware
- **MongoDB & Mongoose:** Schema modeling, validation, and CRUD queries
- **CORS & dotenv:** Cross-origin handling and environment variables
- **MVC Pattern:** Models, Controllers, Routes, and Centralized Error Middleware

## 5. Explanation of Concepts
- **REST APIs:** Stateless HTTP endpoints operating on JSON resources using `GET`, `POST`, `PUT`, and `DELETE`.
- **MVC Architecture:** Separates data schemas (`models/`), business logic (`controllers/`), and URL mappings (`routes/`).
- **Server-Side Price Calculation:** `POST /api/orders` looks up actual food prices from MongoDB rather than trusting client-supplied totals.
- **Error Handling:** Converts Mongoose `CastError` (invalid ObjectId) and `ValidationError` into clear HTTP `400` JSON responses.

## 6. Algorithm / Procedure
1. Configure MongoDB connection in `config/db.js`.
2. Define `Food` and `Order` schemas with validation rules in `models/`.
3. Implement CRUD controller functions in `foodController.js` and `orderController.js`.
4. Bind REST routes in `foodRoutes.js` and `orderRoutes.js`.
5. Add centralized `notFound` and `errorHandler` middleware.
6. Seed the 8 sample FreshBite food items using `seed.js`.
7. Test all endpoints with Postman.

## 7. Folder Structure
```text
EXP2_REST_API/
├── backend/
│   ├── config/db.js
│   ├── models/
│   │   ├── Food.js
│   │   └── Order.js
│   ├── controllers/
│   │   ├── foodController.js
│   │   └── orderController.js
│   ├── routes/
│   │   ├── foodRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── seed.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── README.md
```

## 8. Sample Food Items (`seed.js`)
| # | Food Name | Category | Price |
|---|---|---|---|
| 1 | Idli | Breakfast | ₹30 |
| 2 | Dosa | Breakfast | ₹50 |
| 3 | Poori | Breakfast | ₹45 |
| 4 | Meals | Lunch | ₹80 |
| 5 | Fried Rice | Dinner | ₹90 |
| 6 | Chicken Biryani | Lunch | ₹120 |
| 7 | Parotta | Dinner | ₹40 |
| 8 | Veg Noodles | Snacks | ₹70 |

## 9. Installation Steps
```powershell
cd EXP2_REST_API/backend
copy .env.example .env
npm install
```
Update `MONGO_URI` in `.env` with your running local MongoDB or MongoDB Atlas connection string.

## 10. Execution Steps
**Terminal 1 (Seed sample foods & run server on Port 5000):**
```powershell
npm run seed
npm start
```

## 11. Postman Testing Procedure

### A. Food APIs

| Operation | Method | URL | Expected Status |
|---|---|---|---|
| Get all foods | `GET` | `http://localhost:5000/api/foods` | `200 OK` |
| Get one food | `GET` | `http://localhost:5000/api/foods/:id` | `200 OK` / `404` / `400` |
| Add food | `POST` | `http://localhost:5000/api/foods` | `201 Created` |
| Update food | `PUT` | `http://localhost:5000/api/foods/:id` | `200 OK` |
| Delete food | `DELETE` | `http://localhost:5000/api/foods/:id` | `200 OK` |

**Sample `POST /api/foods` Request Body:**
```json
{
  "foodName": "Masala Vada",
  "category": "Snacks",
  "description": "Crispy spiced lentil fritters served hot with coconut chutney.",
  "price": 25,
  "image": "/images/idli.png",
  "availability": true
}
```

**Expected `201 Created` Response:**
```json
{
  "success": true,
  "message": "Food item created successfully.",
  "data": {
    "_id": "<ObjectId>",
    "foodName": "Masala Vada",
    "category": "Snacks",
    "description": "Crispy spiced lentil fritters served hot with coconut chutney.",
    "price": 25,
    "image": "/images/idli.png",
    "availability": true,
    "createdAt": "2026-12-22T12:00:00.000Z"
  }
}
```

### B. Order APIs

| Operation | Method | URL | Expected Status |
|---|---|---|---|
| Get all orders | `GET` | `http://localhost:5000/api/orders` | `200 OK` |
| Get one order | `GET` | `http://localhost:5000/api/orders/:id` | `200 OK` |
| Create order | `POST` | `http://localhost:5000/api/orders` | `201 Created` |
| Update status | `PUT` | `http://localhost:5000/api/orders/:id` | `200 OK` |
| Delete order | `DELETE` | `http://localhost:5000/api/orders/:id` | `200 OK` |

**Sample `POST /api/orders` Request Body (replace `<FOOD_OBJECT_ID>` with an `_id` from `GET /api/foods`):**
```json
{
  "customerName": "Arjun Kumar",
  "customerEmail": "arjun@college.edu",
  "phoneNumber": "9876543210",
  "items": [
    {
      "foodId": "<FOOD_OBJECT_ID>",
      "quantity": 2
    }
  ]
}
```

**Sample `PUT /api/orders/:id` Request Body:**
```json
{
  "orderStatus": "Preparing"
}
```
Allowed order statuses: `Pending`, `Preparing`, `Ready`, `Completed`, `Cancelled`.

### C. Invalid ID Test
- Send `GET http://localhost:5000/api/foods/not-a-valid-id` → Expected `400 Bad Request` with `{ "success": false, "message": "Invalid food ID: not-a-valid-id" }`.

## 12. Expected Output
- **Figure 2.1:** Postman screenshot of `GET /api/foods` returning the 8 seeded items.
- **Figure 2.2:** Postman screenshot of `POST /api/orders` returning `201 Created` with server-calculated `totalAmount`.

## 13. Result
The MVC-based RESTful API backend for FreshBite Smart Canteen was implemented with Mongoose schemas, CRUD routes, validation, and centralized error handling. Full CRUD verification against MongoDB requires a running MongoDB instance.
