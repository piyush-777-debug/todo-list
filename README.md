# 📝 Todo App

A simple **Todo List application** built with **Node.js, Express, MongoDB, EJS, and Tailwind CSS**.  
This app allows users to register, login, add tasks, and delete tasks.  
User authentication is handled using **JWT tokens** stored in cookies, and passwords are secured with **bcrypt**.

---

## 🚀 Features

- User Registration with secure password hashing  
- User Login with JWT authentication  
- Add new tasks  
- View all tasks  
- Delete tasks  
- Logout functionality  
- Responsive UI built with **Tailwind CSS**

---


---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express  
- **Frontend:** EJS, Tailwind CSS  
- **Database:** MongoDB with Mongoose  
- **Authentication:** JWT (JSON Web Tokens)  
- **Password Security:** bcrypt  

---

🔐 Authentication Flow
On Register/Login, a JWT token is created and stored in cookies.

Middleware isLoggedIn validates the token for protected routes.

Only authenticated users can view or modify their Todo list.

🧑‍💻 Author
Piyush Verma

GitHub: piyush-777-debug


