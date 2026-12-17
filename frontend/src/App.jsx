import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activePage, setActivePage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(false);

  // Profile information
  const [profileName, setProfileName] = useState(
    localStorage.getItem("profileName") || "TaskFlow User"
  );

  const [profileEmail, setProfileEmail] = useState(
    localStorage.getItem("profileEmail") || ""
  );

  const [editingProfile, setEditingProfile] = useState(false);

  // Load tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load tasks");
        }

        const data = await response.json();
        setTasks(data);
      } catch (error) {
        setError("Unable to connect to the backend.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!newTask.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTask.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const savedTask = await response.json();

      setTasks((previousTasks) => [...previousTasks, savedTask]);
      setNewTask("");
      setError("");
    } catch (error) {
      setError("Unable to add task. Please try again.");
      console.error(error);
    }
  };

  // Complete task
  const toggleTask = async (id, completed) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !completed,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const updatedTask = await response.json();

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id ? updatedTask : task
        )
      );
    } catch (error) {
      setError("Unable to update task.");
      console.error(error);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      setError("Unable to delete task.");
      console.error(error);
    }
  };

  // Save profile
  const saveProfile = () => {
    localStorage.setItem("profileName", profileName.trim());
    localStorage.setItem("profileEmail", profileEmail.trim());
    setProfileName(profileName.trim());
    setProfileEmail(profileEmail.trim());
    setEditingProfile(false);
  };

  // Statistics
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;

  // Search and filter
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && task.completed) ||
      (filter === "Pending" && !task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className={`app ${darkMode ? "dark-theme" : ""}`}>

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">TaskFlow.</h2>

        <p className="menu-heading">MENU</p>

        <button
          className={`menu-item ${
            activePage === "Dashboard" ? "active" : ""
          }`}
          onClick={() => setActivePage("Dashboard")}
        >
          <span>▦</span> Dashboard
        </button>

        <button
          className={`menu-item ${
            activePage === "My Tasks" ? "active" : ""
          }`}
          onClick={() => setActivePage("My Tasks")}
        >
          <span>✓</span> My Tasks
        </button>

        <button
          className={`menu-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("Settings")}
        >
          <span>⚙</span> Settings
        </button>

        <div className="sidebar-bottom">
          <p>Stay organized.</p>
          <small>One task at a time.</small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>
              {activePage === "Dashboard"
                ? "My Dashboard"
                : activePage}
            </h1>

            <p>
              {activePage === "Dashboard"
                ? "Manage your daily activities efficiently."
                : activePage === "My Tasks"
                ? "Manage all your tasks in one place."
                : "Customize your TaskFlow experience."}
            </p>
          </div>

          <div className="profile">👤</div>
        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <>
            <section className="welcome">
              <h2>Welcome to TaskFlow! 👋</h2>
              <p>Let's make today productive.</p>
            </section>

            <section className="stats">
              <div className="stat-card">
                <span>📋 Total Tasks</span>
                <h2>{tasks.length}</h2>
                <p>All your tasks</p>
              </div>

              <div className="stat-card">
                <span>✅ Completed</span>
                <h2>{completed}</h2>
                <p>Tasks finished</p>
              </div>

              <div className="stat-card">
                <span>⏳ Pending</span>
                <h2>{pending}</h2>
                <p>Tasks remaining</p>
              </div>
            </section>

            <button
              className="settings-action"
              onClick={() => setActivePage("My Tasks")}
            >
              View My Tasks →
            </button>
          </>
        )}

        {/* My Tasks */}
        {activePage === "My Tasks" && (
          <section className="task-section">

            <div className="task-header">
              <div>
                <h2>My Tasks</h2>
                <p>Organize and track your work.</p>
              </div>
            </div>

            <div className="add-task">
              <input
                type="text"
                placeholder="Enter a new task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && addTask()
                }
              />

              <button onClick={addTask}>
                + Add Task
              </button>
            </div>

            {error && <p className="empty">{error}</p>}

            <input
              className="search"
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filters">
              {["All", "Pending", "Completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "selected" : ""}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="task-list">
              {loading ? (
                <p className="empty">Loading tasks...</p>
              ) : filteredTasks.length === 0 ? (
                <p className="empty">
                  No tasks found. Add a new task!
                </p>
              ) : (
                filteredTasks.map((task) => (
                  <div className="task-item" key={task._id}>
                    <label className="task-name">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() =>
                          toggleTask(task._id, task.completed)
                        }
                      />

                      <span className={task.completed ? "done" : ""}>
                        {task.title}
                      </span>
                    </label>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* Settings */}
        {activePage === "Settings" && (
          <section className="task-section settings-page">

            <h2>⚙ Settings</h2>
            <p>Manage your application preferences.</p>

            {/* Profile Information */}
            <div className="setting-card">
              <h3>👤 Profile Information</h3>

              {editingProfile ? (
                <>
                  <label>Username</label>

                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) =>
                      setProfileName(e.target.value)
                    }
                    placeholder="Enter your username"
                  />

                  <label>Email Address</label>

                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) =>
                      setProfileEmail(e.target.value)
                    }
                    placeholder="Enter your email"
                  />

                  <button
                    className="settings-action"
                    onClick={saveProfile}
                    disabled={!profileName.trim()}
                  >
                    💾 Save Changes
                  </button>

                  <button
                    className="settings-action"
                    onClick={() => {
                      setProfileName(
                        localStorage.getItem("profileName") ||
                        "TaskFlow User"
                      );

                      setProfileEmail(
                        localStorage.getItem("profileEmail") || ""
                      );

                      setEditingProfile(false);
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <p>Username: {profileName}</p>

                  <p>
                    Email: {profileEmail || "Not added"}
                  </p>

                  <button
                    className="settings-action"
                    onClick={() => setEditingProfile(true)}
                  >
                    ✏️ Edit Profile
                  </button>
                </>
              )}
            </div>

            {/* Appearance */}
            <div className="setting-card">
              <h3>🎨 Appearance</h3>

              <p>Change your dashboard theme.</p>

              <button
                className="settings-action"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode
                  ? "☀️ Switch to Light Mode"
                  : "🌙 Switch to Dark Mode"}
              </button>
            </div>

            {/* About */}
            <div className="setting-card">
              <h3>ℹ️ About TaskFlow</h3>

              <p>
                TaskFlow helps you organize and manage your daily tasks.
              </p>

              <p>Version 1.0.0</p>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default App;