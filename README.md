# TaskFlow - Level 2 Full-Stack Task Manager

TaskFlow is a robust, full-stack Task Management application built with modern web technologies. This project is upgraded to **Level 2** requirements, featuring secure authentication, role-based access control (RBAC), and a polished user interface.

## 🚀 Features

- **Full CRUD operations** for tasks.
- **Enhanced Task Metadata**: Priority levels (Low, Medium, High) and Due Dates.
- **Secure Authentication**: JWT-based auth with HTTP-only cookies and bcrypt password hashing.
- **Role-Based Access Control (RBAC)**: Supports `user` and `admin` roles.
- **Modern UI**: Built with React (Vite), featuring glassmorphism, micro-animations (Framer Motion), and Lucide icons.
- **Responsive Design**: Works seamlessly across desktop and mobile devices.
- **Clean Architecture**: Organized into `client` and `server` directories for clear separation of concerns.

## 🛠️ Tech Stack

### Backend
- **Node.js & Express**: Fast and minimalist web framework.
- **PostgreSQL**: Reliable relational database.
- **Sequelize ORM**: Promise-based Node.js ORM for PostgreSQL.
- **JWT & bcryptjs**: For secure authentication and password hashing.
- **Dotenv**: Environment variable management.

### Frontend
- **React (Vite)**: Modern frontend library and build tool.
- **React Router**: Client-side routing for seamless navigation.
- **Axios**: Promised-based HTTP client for API communication.
- **Lucide React**: Beautifully simple icons.
- **Vanilla CSS**: Custom-crafted modern styling with glassmorphism.

## 📋 Prerequisites

- Node.js (v16+)
- PostgreSQL installed and running

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd task_manager_lvl2
```

### 2. Backend Setup
1. Navigate to the server directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example`:
   ```env
   PORT=3000
   JWT_SECRET=your_jwt_secret
   DB_NAME=task_manager_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   CORS_ORIGIN=http://localhost:5173
   NODE_ENV=development
   ```
4. Start the server (Development mode): `npm run dev`

### 3. Frontend Setup
1. Open a new terminal and navigate to the client directory: `cd client`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## 🔑 API Endpoints

### Auth
- `POST /api/auth/signup`: Register a new user.
- `POST /api/auth/login`: Login and receive HTTP-only cookie.
- `POST /api/auth/logout`: Clear authentication cookie.
- `GET /api/auth/me`: Get current user details.

### Tasks
- `GET /api/tasks`: List all tasks for the logged-in user.
- `POST /api/tasks`: Create a new task (title, priority, dueDate).
- `PUT /api/tasks/:id`: Update a task (title, completed, priority, dueDate).
- `DELETE /api/tasks/:id`: Remove a task.

## 📜 Role-Based Access
- **User**: Can manage their own tasks.
- **Admin**: Has additional permissions (extendable for user management, etc.).

---
*Created by Antigravity for Level 2 Full-Stack Submission.*
