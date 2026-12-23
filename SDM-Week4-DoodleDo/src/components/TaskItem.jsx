
import { Check, Trash2 } from "lucide-react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <button
        className="check-btn"
        onClick={() => onToggle(task.id)}
        aria-label="Toggle task completion"
      >
        {task.completed && <Check size={17} />}
      </button>

      <span className="task-text">{task.title}</span>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default TaskItem;
