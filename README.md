# Food Delivery App

A full-stack Food Delivery Web Application built using the MERN stack.  
This project includes:

- Customer Frontend
- Admin Dashboard
- Backend API Server

---

# Tech Stack

## Frontend
- React.js
- Vite
- React Router DOM
- Axios

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer

## Admin Panel
- React.js
- Vite
- React Toastify

## Payment Integration
- Stripe
- Razorpay

---

# Project Structure

```bash
Food-Delivery/
│
├── frontend/     # User website
├── admin/        # Admin dashboard
├── backend/      # Backend server & APIs
Features
User Features
Browse food items
Add to cart
Place orders
User authentication
Online payment integration
Admin Features
Add food items
Remove food items
Manage orders
View uploaded food images
Installation
1. Clone Repository
git clone https://github.com/your-username/food-delivery.git
cd food-delivery
Backend Setup
cd backend
npm install

Create a .env file inside backend/ and add:

MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_key
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

Run backend:

npm run server
Frontend Setup
cd frontend
npm install
npm run dev
Admin Panel Setup
cd admin
npm install
npm run dev
