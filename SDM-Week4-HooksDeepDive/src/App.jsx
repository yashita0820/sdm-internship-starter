import React, { useEffect, useMemo, useReducer } from "react";
import { Plus, Trash2, CheckCircle2, BookOpen } from "lucide-react";
import "./App.css";

// Custom hook: saves and loads data from localStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = React.useState(() => {
    const savedValue = localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Reducer: manages all task actions
function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, action.payload];

    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);

    default:
      return state;
  }
}

function App() {
  const [savedTasks, setSavedTasks] = useLocalStorage("studysprint-tasks", []);

  const [tasks, dispatch] = useReducer(taskReducer, savedTasks);

  const [taskInput, setTaskInput] = React.useState("");
  const [filter, setFilter] = React.useState("All");

  useEffect(() => {
    setSavedTasks(tasks);
  }, [tasks, setSavedTasks]);

  // useMemo: calculates task statistics only when tasks change
  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const total = tasks.length;

    return {
      total,
      completed,
      pending: total - completed,
      progress: total === 0 ? 0 : Math.round((completed / total) * 100),
    };
  }, [tasks]);

  // useMemo: filters tasks when tasks or filter changes
  const filteredTasks = useMemo(() => {
    if (filter === "Pending") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "Completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  function addTask(event) {
    event.preventDefault();

    if (!taskInput.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        title: taskInput.trim(),
        completed: false,
      },
    });

    setTaskInput("");
  }

  return (
    <main className="app">
      <header className="header">
        <div className="logo">
          <BookOpen size={28} />
          <span>StudySprint</span>
        </div>
        <p>Small study goals. Big achievements.</p>
      </header>

      <section className="dashboard">
        <h1>Your Study Space ✨</h1>
        <p className="subtitle">One task at a time. You've got this!</p>

        <div className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <strong>{stats.completed}</strong>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <strong>{stats.pending}</strong>
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-heading">
            <span>Study Progress</span>
            <strong>{stats.progress}%</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${stats.progress}%` }}
            />
          </div>
        </div>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="What do you want to study?"
            value={taskInput}
            onChange={(event) => setTaskInput(event.target.value)}
          />
          <button type="submit">
            <Plus size={18} /> Add Task
          </button>
        </form>

        <div className="filters">
          {["All", "Pending", "Completed"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty">
              No tasks here yet. Add a study goal to get started! 📚
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-item" key={task.id}>
                <button
                  className={`task-check ${task.completed ? "checked" : ""}`}
                  onClick={() =>
                    dispatch({ type: "TOGGLE_TASK", payload: task.id })
                  }
                  type="button"
                >
                  <CheckCircle2 size={21} />
                </button>

                <span className={task.completed ? "completed" : ""}>
                  {task.title}
                </span>

                <button
                  className="delete-button"
                  onClick={() =>
                    dispatch({ type: "DELETE_TASK", payload: task.id })
                  }
                  type="button"
                  aria-label="Delete task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <footer>Made with focus & a little coffee ☕</footer>
    </main>
  );
}

export default App;
