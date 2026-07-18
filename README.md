---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- CORS
- dotenv
- Nodemon

---

## 📁 Project Structure

```
COLLEGE_ERP
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── uploads
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── server.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project

```bash
cd college-erp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create a `.env` File

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### 5. Start the Server

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

The server will run on:

```
http://localhost:5000
```
---

# 📡 API Modules

The project contains the following REST API modules:

- Authentication & Users
- Student Management
- Faculty Management
- Attendance Management
- Subject Management
- Result Management
- Fee Management
- Timetable Management
- Dashboard
- Notice Management

---

# 🔐 Authentication

This project uses **JWT (JSON Web Token)** for authentication.

Protected routes require the following HTTP header:

```http
Authorization: Bearer <your_jwt_token>
```

---

# 👥 User Roles

The system supports the following roles:

- Principal
- HOD
- Staff
- Student

Each role has different permissions using Role-Based Authorization.

---

# 🚀 Future Improvements

Some features that can be added in the future:

- File Uploads
- Email Notifications
- Password Reset
- Student ID Card Generation
- Marks Analytics
- Docker Support
- Unit Testing
- API Documentation using Swagger

---

# 👨‍💻 Author

**Varsharani**

Backend Developer

---

# 📄 License

This project is created for educational purposes.