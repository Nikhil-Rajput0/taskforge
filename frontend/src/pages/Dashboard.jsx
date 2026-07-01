import { useEffect, useState, useCallback, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchTasks, createTask, updateTask, deleteTask } from "../api/tasks";
import TaskCard from "../components/TaskCard";
import TaskFormModal from "../components/TaskFormModal";
import Toast from "../components/Toast";

const FILTERS = [
  { key: "all", label: "All tasks" },
  { key: "todo", label: "To do" },
  { key: "in-progress", label: "In progress" },
  { key: "done", label: "Done" },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = filter === "all" ? {} : { status: filter };
      const res = await fetchTasks({ ...params, limit: 100 });
      setTasks(res.data.tasks);
    } catch (err) {
      setToast({ type: "error", message: err.message || "Could not load tasks." });
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const counts = useMemo(() => {
    const c = { all: tasks.length, todo: 0, "in-progress": 0, done: 0 };
    tasks.forEach((t) => (c[t.status] = (c[t.status] || 0) + 1));
    return c;
  }, [tasks]);

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, payload);
        setToast({ type: "success", message: "Task updated." });
      } else {
        await createTask(payload);
        setToast({ type: "success", message: "Task created." });
      }
      setModalOpen(false);
      await loadTasks();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return;
    try {
      await deleteTask(task._id);
      setToast({ type: "success", message: "Task deleted." });
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
    } catch (err) {
      setToast({ type: "error", message: err.message || "Could not delete task." });
    }
  };

  return (
    <div className="dash-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="dot" />
          TaskForge
        </div>

        <div className="sidebar-user">
          <div className="name">{user?.name}</div>
          <div className="email">{user?.email}</div>
          <span className="role-tag">{user?.role}</span>
        </div>

        <div className="status-filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={filter === f.key ? "active" : ""}
              onClick={() => setFilter(f.key)}
            >
              <span>{f.label}</span>
              <span className="count">{counts[f.key] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className="btn btn-ghost" style={{ width: "100%" }} onClick={logout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="dash-main">
        <div className="dash-topbar">
          <div>
            <h1>{user?.role === "admin" ? "All tasks" : "Your work order"}</h1>
            <p>
              {user?.role === "admin"
                ? "Admin view — showing tasks across every user."
                : "Tasks scoped to your account only."}
            </p>
          </div>
          <button className="btn btn-primary" style={{ width: "auto" }} onClick={openCreate}>
            + New task
          </button>
        </div>

        {loading ? (
          <p>Loading tasks…</p>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <h3>Nothing here yet</h3>
            <p>Create your first task to get the forge going.</p>
          </div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>

      {modalOpen ? (
        <TaskFormModal
          initial={editingTask}
          submitting={submitting}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      ) : null}

      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
