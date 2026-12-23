
import { useState } from "react";
import { Plus } from "lucide-react";

function TaskForm({ onAddTask }) {
  const [task, setTask] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!task.trim()) return;

    onAddTask(task.trim());
    setTask("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to get done?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        <Plus size={19} />
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
