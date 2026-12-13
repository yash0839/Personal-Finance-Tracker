# 💰 Personal Finance Tracker

A full-stack web application to manage personal income and expenses, track transactions, and monitor financial activity through a dashboard.

## 🚀 Features

- User Registration and Login
- JWT-based Authentication
- Add, View, Update and Delete Transactions
- Income and Expense Tracking
- Transaction Categories
- Search and Filter Transactions
- Dashboard with Financial Summary
- Total Income, Expenses and Balance
- Responsive User Interface

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Axios
- React Router DOM

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

 ## 🔑 Demo Login Credentials

Use the following credentials to test the application:

```json
{
  "email": "testuser@gmail.com",
  "password": "test123456"
}
```

**Note:** These are demo credentials. Do not use real or personal passwords for testing.

## 📁 Project Structure

```text
Personal-Finance-Tracker/
├── client/
│   └── src/
└── server/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── server.js
    ├── .env
    └── package.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Personal-Finance-Tracker
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | JWT authentication secret |

## 📌 Project Status

Currently under development. More features and improvements are planned.

## 👨‍💻 Author

**Yash Patil**

B.Sc. Computer Science Graduate

- GitHub: https://github.com/yash0839
- LinkedIn: https://linkedin.com/in/yash-patil-78b534342

---

⭐ If you find this project useful, consider giving it a star!
