# 🛒 E-Commerce Website

A full-stack E-Commerce web application that allows users to browse products, manage their shopping cart, place orders, and enjoy a smooth online shopping experience.

## 🚀 Features

### 👤 User Features
- User registration and login.
- Secure authentication and authorization.
- Browse and explore products.
- View product details.
- Add products to shopping cart.
- Update product quantities.
- Remove products from cart.
- Place orders.
- Secure online payment integration.
- View order details and order history.

### 🔐 Admin Features
- Admin authentication.
- Add new products.
- Update existing products.
- Delete products.
- Manage product inventory.
- View and manage customer orders.

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript
- Axios

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB

### Other Tools & Technologies
- Git & GitHub
- JWT Authentication
- Cloudinary (Image Management)
- Razorpay (Payment Integration)

## 📁 Project Structure

```text
E-Commerce-Project/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── assets/
│   │   └── App.jsx
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: Update the folder structure if your actual project is different.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Pradeep9569/E-Commerce-Project.git
```

### 2. Navigate to the Project

```bash
cd E-Commerce-Project
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure your environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the backend:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 🔑 Environment Variables

Configure your environment variables according to your backend and frontend requirements.

**Important:** Never share or upload your `.env` files, API keys, database credentials, or secret keys to GitHub.

## 🎯 Project Objective

The main objective of this project is to develop a complete online shopping platform using modern full-stack web development technologies. It provides practical experience with frontend development, backend APIs, database management, authentication, and payment integration.

## 👨‍💻 Developer

**Pradeep Yadav**

- GitHub: [@Pradeep9569](https://github.com/Pradeep9569)

## ⭐ Support

If you like this project, please give it a star ⭐ on GitHub!

---

**Made with ❤️ using React.js, Node.js, Express.js, and MongoDB.**
