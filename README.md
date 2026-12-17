# TaskFlow – Task Management Application

## Overview
TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize, manage, and track their daily activities through a simple and user-friendly dashboard.

## Technologies Used
- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – Runtime environment
- CSS – Styling
- Vite – Frontend development tool

## Features
- Dashboard with task statistics
- Add new tasks
- Mark tasks as completed
- Delete tasks
- Search tasks
- Filter tasks by All, Pending, and Completed
- Editable profile information
- Dark mode and light mode
- MongoDB database integration
- Persistent task storage

## Project Structure

TaskFlow/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:5173/

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Add a new task |
| PATCH | /api/tasks/:id | Update task completion |
| DELETE | /api/tasks/:id | Delete a task |

## Database

TaskFlow uses MongoDB to store task information, including task titles, completion status, and timestamps.

## Future Improvements
- User authentication
- Task deadlines and priorities
- Task categories
- Notifications

## Author
Developed as a full-stack MERN application for a technical assessment.