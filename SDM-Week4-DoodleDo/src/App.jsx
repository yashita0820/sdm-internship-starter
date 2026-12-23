import { useState } from "react";

import Header from "./components/Header";
import Stats from "./components/Stats";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Plan my day", completed: true },
    { id: 2, title: "Learn React basics", completed: false },
    { id: 3, title: "Finish my assignments", completed: false },
  ]);

  // Add a new task
  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  // Mark a task as completed or pending
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete a task
  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR LITTLE PRODUCTIVITY SPACE ✳</p>
            <h1>Make today <span>count.</span></h1>
            <p className="welcome-text">
              Small steps every day lead to big things.
              Let's get things done!
            </p>
          </div>

          <div className="welcome-decoration">✳</div>
        </section>

        <Stats
          total={total}
          completed={completed}
          pending={pending}
        />

        <section className="tasks-container">
          <TaskForm onAddTask={addTask} />

          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </section>

        <footer className="footer">
          Made with love & a little doodle magic <span>♥</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
