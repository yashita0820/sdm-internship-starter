
import { ListTodo } from "lucide-react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <section className="task-section">
      <div className="section-heading">
        <div>
          <h2>Today's Tasks</h2>
          <p>A little progress goes a long way.</p>
        </div>

        <ListTodo size={23} />
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <span>✳</span>
          <h3>Nothing on your list yet!</h3>
          <p>Add your first task and get started.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
