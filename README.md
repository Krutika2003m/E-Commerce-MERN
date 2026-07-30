# Multi-Role MERN E-Commerce Website

A full-stack e-commerce platform built with MongoDB, Express, React, and Node.js,
supporting three roles: **Admin**, **Vendor**, and **Customer**.

## Project Structure

```
E-Commerce-MERN/
├── backend/      Node.js + Express + MongoDB REST API
└── frontend/     React (Vite) client
```

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
```

Edit `backend/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173

# Optional — leave blank to have emails logged to the console instead of sent
EMAIL_USER=
EMAIL_PASS=
```

> To send real emails, use a Gmail address with a Google **App Password**
> (not your normal password) for `EMAIL_PASS`.

Start the backend:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start
```

The API runs at `http://localhost:5000`. Uploaded images are served at
`http://localhost:5000/uploads/<filename>`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` and talks to the backend at
`http://localhost:5000/api` (configured in `src/api/axiosInstance.js`).

### 3. Creating your first Admin account

There's no public "sign up as Admin" — by design, only Customers can self-register.
To bootstrap your first Admin:

1. Register normally at `/register` (this creates a Customer).
2. Manually update that user's `role` field to `"Admin"` directly in MongoDB
   (e.g. via `mongosh` or MongoDB Compass):
   ```js
   db.users.updateOne({ email: "you@example.com" }, { $set: { role: "Admin" } })
   ```
3. Log out and log back in — you'll be routed to `/admin/dashboard`.

From there, the Admin can create Vendor accounts via **Admin → Users** (role dropdown)
or the `/api/users/create-vendor` endpoint.

## Features

- JWT authentication with role-based authorization (Admin / Vendor / Customer)
- Brand, Category, and Product CRUD with image uploads (Multer)
- Product search, filtering (category/brand/price), sorting, and pagination
- Shopping cart with live stock validation and discount calculations
- Full order lifecycle: place → confirm → ship → deliver, with cancellation
- Product reviews & ratings (one review per customer per product)
- Email notifications via Nodemailer (registration, order confirmation, status updates, password reset)
- Admin dashboard (users, vendors, sales, order stats) and Vendor dashboard (own products/orders/revenue)
- Centralized error handling and input validation

## Notes

- `backend/uploads/` is where product/brand/category/profile images are stored;
  it's gitignored, so the folders ship empty (with `.gitkeep` placeholders).
- This project was built and validated in a sandboxed environment without
  live MongoDB/network access — all files pass syntax checks, import
  resolution checks, and Express route/middleware boot tests. Full
  end-to-end (DB-backed) testing should be done against your local MongoDB.
