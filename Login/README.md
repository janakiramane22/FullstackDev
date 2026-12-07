# Admin Login & Registration System (MERN + JWT)

Full-stack Admin Authentication System built with **React.js (Vite)**, **Node.js + Express.js**, **MongoDB (Mongoose)**, **bcryptjs** password hashing, and **JWT** authentication.

## Features
- **Admin Registration Form**: First Name, Last Name, Phone Number, Email, Create Password, Confirm Password, and Register button.
- **Admin Login Form**: Username (supports username or email), Password, and Login button.
- **Password Hashing**: Passwords are salted and hashed with `bcryptjs` (12 salt rounds) via a Mongoose pre-save hook before storage.
- **JWT Authentication**: Signed Bearer tokens (`jsonwebtoken`) verified by `protect` and `requireAdmin` middleware for protected routes (`/api/auth/me` and `/dashboard`).

## Running Locally

### 1. Start MongoDB
Ensure MongoDB is running locally (default URI: `mongodb://127.0.0.1:27017/admin_auth_db`), or update `server/.env` with your MongoDB Atlas connection string.

### 2. Start the Backend (`server/`)
```bash
cd server
npm install
npm run dev
```
The API runs on `http://localhost:5000`.

### 3. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
The React app runs on `http://localhost:5173`.
