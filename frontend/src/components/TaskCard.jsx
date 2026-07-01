const priorityLabel = { low: "L", medium: "M", high: "H" };
const statusLabel = { todo: "To do", "in-progress": "In progress", done: "Done" };

export default function TaskCard({ task, onEdit, onDelete }) {
  const due = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;

  return (
    <div className="task-card">
      <div className="task-card-top">
        <div className="task-title">{task.title}</div>
        <div className={`priority-seal ${task.priority}`} title={`${task.priority} priority`}>
          {priorityLabel[task.priority]}
        </div>
      </div>

      {task.description ? <p className="task-desc">{task.description}</p> : null}

      <span className={`status-pill ${task.status}`}>{statusLabel[task.status]}</span>

      <div className="task-meta">
        <span>{due ? `Due ${due}` : "No due date"}</span>
        <div className="task-actions">
          <button className="btn-icon" onClick={() => onEdit(task)} aria-label="Edit task" title="Edit">
            ✎
          </button>
          <button
            className="btn-icon"
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            title="Delete"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
