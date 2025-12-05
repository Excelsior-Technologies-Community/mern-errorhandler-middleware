# MERN Error Handling Middleware Demo

## 📸 Screenshots

### Application Overview
![Screenshot 1](screenshots/Screenshot%20(762).png)

### User Management Interface
![Screenshot 2](screenshots/Screenshot%20(763).png)

### Error Handling in Action
![Screenshot 3](screenshots/Screenshot%20(764).png)

### API Response Examples
![Screenshot 4](screenshots/Screenshot%20(765).png)

### Development Environment
![Screenshot 5](screenshots/Screenshot%20(766).png)

---

This project is a **MERN stack application** demonstrating **custom error handling middleware** in Express along with a React frontend.  
It provides CRUD operations for users with proper error responses and stack traces (in development mode).

---

## ⚙️ Technologies Used
 
- **Backend:** Node.js, Express, MongoDB, Mongoose  
- **Middleware:** express-async-handler, custom error handling  
- **Other:** dotenv, cors

---

2️⃣ Backend Setup
cd Backend
npm install


Create a .env file in the Backend folder with:

MONGODB_URL=<your-mongodb-connection-string>
PORT=5000

Start the backend server:

npm run dev
# or
node server.js


The backend will run on: http://localhost:5000

🛠 Features

User CRUD API

Create a new user

Get all users

Get a user by ID

Delete a user

Error Handling

404 Not Found for invalid routes

Custom error messages for invalid operations

Stack trace visible in development mode

📌 API Endpoints

Base URL: http://localhost:5000/api/users

Method	Endpoint	Description	Request Body
GET	/	Get all users	N/A
GET	/:id	Get a user by ID	N/A
POST	/	Create a new user	{ name, email, password }
DELETE	/:id	Delete a user by ID	N/A

Error responses:

404 – User not found or route not found

400 – User already exists

500 – Server error