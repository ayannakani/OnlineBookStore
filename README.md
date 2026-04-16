# Online Book Store

A full-stack online book store project built to match the uploaded academic rubric:

- React-based frontend with routing, responsive UI, forms, and validation
- Node.js + Express backend with REST APIs
- MongoDB database connectivity with Mongoose models
- CRUD operations for books and order management
- JWT authentication, bcrypt password hashing, role-based access
- Environment variable setup and project documentation

## Tech Stack

- Frontend: React, Vite, React Router, Axios, custom CSS
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Project Structure

```text
online-book-store-ayan/
  backend/
  frontend/
  package.json
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment variables

Copy the sample files and update them:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Update `backend/.env`:

- `MONGO_URI` should point to your MongoDB database
- `JWT_SECRET` should be a secure random string
- `CLIENT_URL` should match your frontend URL

### 3. Seed demo data

```bash
cd backend
npm run seed
```

Demo credentials after seeding:

- Admin: `admin@bookstore.com` / `admin123`
- User: `user@bookstore.com` / `user123`

### 4. Run the project

From the root folder:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`
Backend runs on `http://localhost:5050`

## Features Completed

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Role-based admin access
- View, search, and filter books
- Add books to cart
- Place orders with shipping details
- View personal order history
- Admin panel for adding, editing, and deleting books
- Admin order status management
- Responsive UI with reusable components
- Error handling and form validation

## Submission Notes

This project is designed to satisfy the following rubric areas:

- Frontend design and development
- Backend development and database connectivity
- Authentication and security
- Final submission readiness with README and structured code
