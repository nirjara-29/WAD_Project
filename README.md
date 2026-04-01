# Full-Stack Hospital Management System (MERN)

A complete, production-ready MERN Stack application featuring role-based access control, appointment booking, patient records (EMR), and beautiful dark-mode supported interfaces.

## 🚀 Technologies Used
- **Database:** MongoDB (Mongoose)
- **Backend:** Node.js, Express.js
- **Auth:** JWT, bcryptjs
- **File Upload:** Multer
- **Frontend:** React (Vite), Tailwind CSS v4
- **State Management:** React Context API

## 📋 Features
- **Admin Role:** Manage system, view analytics, oversee doctors and patients.
- **Doctor Role:** View schedules, approve/reject appointments, update patient EMR.
- **Patient Role:** Create profile, book appointments, view appointment history and EMRs.
- **System Dark Mode:** Native tracking and switching built-in.

## 🛠 Setup Instructions

### 1. Backend Setup
1. CD into the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Your database config is inside `backend/.env`. (Make sure MongoDB is running locally at mongodb://127.0.0.1:27017 or change it to Atlas URI).
4. Run the development server (runs on port 5000):
   ```bash
   npm run dev 
   ```

### 2. Frontend Setup
1. Open a new terminal and CD into the frontend directory:
   ```bash
   cd frontend
   ```
2. Run the Vite development server:
   ```bash
   npm run dev
   ```

## 🔐 Sample Test Flow
1. **Register User:** Go to `http://localhost:5173/register` and select "Admin", "Doctor", or "Patient".
2. **Login:** Login with the credentials.
3. **Dashboards:** You will automatically route to `/admin`, `/doctor`, or `/patient` and see beautiful metrics!
