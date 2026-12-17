# TaskFlow – Task Management Application

## 1. Project Overview

TaskFlow is a full-stack task management application built using the MERN stack. It allows users to organize daily tasks, track progress, and manage completed and pending tasks through a simple dashboard.

## 2. Features and Functionality

- Add new tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Search tasks by title.
- Filter tasks by All, Pending, and Completed.
- Dashboard displaying total, completed, and pending task counts.
- Editable profile information.
- Dark mode and light mode.
- Persistent task storage using MongoDB.

## 3. Technologies Used

**Frontend**
- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas

## 4. Application Architecture

TaskFlow follows a client-server architecture.

- Frontend: React application responsible for the user interface.
- Backend: Node.js and Express.js provide REST API endpoints.
- Database: MongoDB stores task information.
- Mongoose: Handles database models and operations.

### Project Structure

```text
TaskFlow/
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## 5. Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### Clone the Repository

```bash
git clone https://github.com/sirimerugu16/TaskFlow-project.git
cd TaskFlow-project
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never upload your `.env` file to GitHub.

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

## 6. Running the Application

### Start the Backend

From the backend folder:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Start the Frontend

From the frontend folder:

```bash
npm run dev
```

Open the Vite URL shown in the terminal, usually:

`http://localhost:5173`

Keep both terminals running while using the application.

## 7. Screenshots and Demonstration

Screenshots of the following features can be added here:

## Screenshots

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### My Tasks
![TaskFlow My Tasks](screenshots/my-tasks.png)

### Settings
![TaskFlow Settings](screenshots/settings.png)

## 8. AI Development Experience

I used Visual Studio Code as my primary development environment.

I also used ChatGPT for development guidance, understanding MERN concepts, troubleshooting errors, and improving the implementation.

I did not use the Code0 VS Code extension during this development process.

## 9. Specific Development Tasks and AI Assistance

The following are examples of tasks where I used ChatGPT for development assistance:

1. Understanding the MERN stack project structure and setting up the React frontend and Express backend.
2. Creating and understanding the MongoDB task model and REST API routes.
3. Connecting the frontend to the backend API and resolving task creation issues.
4. Implementing task management features, including adding, completing, deleting, searching, and filtering tasks.
5. Troubleshooting Git commands, resolving a README merge conflict, and uploading the project to GitHub.

These tasks involved learning, testing, and understanding the implementation.

## Future Improvements

- User authentication.
- Task deadlines and priorities.
- Task categories.
- Notifications.

## Author

Developed as a full-stack MERN application for a technical assessment.

**GitHub Repository:**  
https://github.com/sirimerugu16/TaskFlow-project
