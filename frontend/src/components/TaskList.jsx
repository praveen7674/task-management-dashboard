export default function TaskList({ tasks, onEdit, onDelete, onToggleStatus, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, idx) => (
          <div key={idx} className="h-20 animate-pulse rounded-xl bg-slate-200" />
        ))}
      </div>
    );
  }

  if (!tasks.length) {
    return <div className="rounded-xl border bg-white p-8 text-center text-slate-500">No tasks found.</div>;
  }

  return (
    <div className="grid gap-3">
      {tasks.map((task) => (
        <div key={task._id} className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h4 className="font-semibold text-slate-900">{task.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{task.description || "No description"}</p>
              <p className="mt-2 text-xs text-slate-400">{new Date(task.createdAt).toLocaleString()}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onToggleStatus(task)}
                className={`rounded-lg px-3 py-1 text-sm ${
                  task.status === "completed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                }`}
              >
                {task.status}
              </button>
              <button onClick={() => onEdit(task)} className="rounded-lg border px-3 py-1 text-sm">
                Edit
              </button>
              <button onClick={() => onDelete(task._id)} className="rounded-lg bg-red-50 px-3 py-1 text-sm text-red-600">
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
