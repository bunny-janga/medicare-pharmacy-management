# ✚ MediCare — Pharmacy Inventory & POS Management System

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.5-764ABC?style=flat-square&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.1-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![JSON Server](https://img.shields.io/badge/JSON_Server-REST_API-0D9488?style=flat-square)
![Deployed on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=flat-square&logo=vercel)

**MediCare** is a full-stack retail pharmacy inventory, dispensing, and Point-of-Sale (POS) management web application built with **React**, **Redux Toolkit**, **React Router**, **Axios**, and **JSON Server**. Designed to streamline counter billing and stock compliance, it provides real-time KPI monitoring, role-based pharmacist CRUD controls, expiry/low-stock alerts, and instant GST invoice generation.

---

## 🌐 Live Demo & Credentials

* **Frontend (Vercel):** `https://medicare-pharmacy.vercel.app` *(update with your live Vercel URL)*
* **Backend API (Render):** `https://medicare-pharmacy-api.onrender.com` *(update with your live Render URL)*
* **Demo Pharmacist Login:**
  * **Email:** `admin@pharmacy.com`
  * **Password:** `admin123`

---

## ✨ Core Features

| Module | Capabilities |
| :--- | :--- |
| **📊 Clinical Dashboard** | Live KPI summary cards tracking catalog SKUs, total shelf units, prescription-controlled medicines, low-stock alerts, and cart/wishlist counts. |
| **💊 Inventory CRUD & Restock** | Authenticated pharmacists (`ProtectedRoute`) can create, edit, delete, and one-click restock (`+10 Stock`) medicines via RESTful Axios calls. |
| **⚠️ Safety & Expiry Compliance** | Automatic **Rx Required / OTC Safe** tags, low-stock badges (`≤ 20 units`), and near-expiry warnings (`≤ 90 days`). |
| **🛒 Cart & Instant POS Checkout** | Persistent Redux + `localStorage` shopping cart with quantity controls, 5% medical GST calculation, free delivery threshold (`> ₹500`), and live stock deduction on order placement. |
| **🧾 Printable Order History** | Dedicated `/orders` ledger displaying itemized customer invoices, payment modes, total revenue, and one-click `window.print()` billing statements. |
| **🔍 Multi-Criteria Search & Sort** | Real-time search by medicine or manufacturer, filtering by therapeutic category (7 departments), budget tier, and Rx/OTC status, plus sorting by rating, stock, or price. |
| **❤️ Persistent Favorites** | Global Redux Toolkit wishlist synced with `localStorage` for quick bookmarking and one-click ordering of frequently dispensed items. |

---

## 📁 Project Structure

```text
medicare-pharmacy-management/
├── .gitignore
├── README.md
├── pharmacy-backend/
│   ├── db.json                  # Mock REST database (users, 16 medicines, orders)
│   └── package.json             # JSON Server scripts (local & Render)
└── pharmacy-frontend/
    ├── public/
    │   └── _redirects           # SPA fallback routing
    ├── src/
    │   ├── app/
    │   │   └── store.js         # Redux Toolkit store configuration
    │   ├── components/
    │   │   ├── MedicineCard.jsx # Product card with Rx/expiry badges, CRUD & cart actions
    │   │   └── Navbar.jsx       # Responsive navigation with live cart/favorite counters
    │   ├── features/
    │   │   ├── cartSlice.js     # Cart state & LocalStorage persistence
    │   │   └── favoriteSlice.js # Wishlist state & LocalStorage persistence
    │   ├── pages/
    │   │   ├── Home.jsx         # Hero banner, live KPIs, category grid & top-rated items
    │   │   ├── Medicines.jsx    # Searchable, filterable & sortable inventory catalog
    │   │   ├── MedicineDetails.jsx # Detailed formulation specs & direct purchase bar
    │   │   ├── AddMedicine.jsx  # Protected form to add new stock
    │   │   ├── EditMedicine.jsx # Protected form to update existing stock
    │   │   ├── Cart.jsx         # Cart summary, GST calculation & checkout form
    │   │   ├── Orders.jsx       # Order history & printable sales statement
    │   │   ├── Favorites.jsx    # Saved medicines view
    │   │   ├── Login.jsx        # Pharmacist authentication
    │   │   ├── Signup.jsx       # Pharmacist registration
    │   │   └── Logout.jsx       # Session cleanup
    │   ├── routes/
    │   │   ├── AppRoutes.jsx    # Application route definitions
    │   │   └── ProtectedRoute.jsx # Auth guard for pharmacist-only routes
    │   ├── services/
    │   │   └── api.js           # Pre-configured Axios client
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── vercel.json              # Vercel SPA rewrite rules
    └── vite.config.js
```

---

## 🚀 Local Setup & Installation

### 1. Start the Backend Server (Terminal 1)
```bash
cd pharmacy-backend
npm install
npm start
```
The REST API starts at `http://localhost:3000` (`/users`, `/medicines`, `/orders`).

### 2. Start the Frontend App (Terminal 2)
```bash
cd pharmacy-frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## ☁️ Cloud Deployment (Monorepo Setup)

1. **Render (Backend):** Create a Web Service from `medicare-pharmacy-management`, set **Root Directory** to `pharmacy-backend`, **Build Command** to `npm install`, and **Start Command** to `npm run start:render`.
2. **Connect API URL:** Update `baseURL` in `pharmacy-frontend/src/services/api.js` with your live Render URL.
3. **Vercel (Frontend):** Import `medicare-pharmacy-management` into Vercel, set **Root Directory** to `pharmacy-frontend`, and deploy.

---

## 👨‍💻 Author

**(Bunny Janga)**
* GitHub: [@bunny-janga](https://github.com/bunny-janga)
