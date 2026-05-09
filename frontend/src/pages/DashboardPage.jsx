import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "../layouts/DashboardLayout";
import TaskStats from "../components/TaskStats";
import TaskList from "../components/TaskList";
import TaskFormModal from "../components/TaskFormModal";
import { taskService } from "../services/taskService";
import { getErrorMessage } from "../utils/errorMessage";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await taskService.getTasks({
        status,
        search,
        page,
        limit: 8
      });
      setTasks(response.data.data.tasks);
      setStats(response.data.data.stats);
      setTotalPages(response.data.data.pagination.totalPages || 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [status, search, page]);

  const handleCreateOrUpdate = async (values) => {
    setSaving(true);
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, values);
        toast.success("Task updated");
      } else {
        await taskService.createTask(values);
        toast.success("Task created");
      }
      setModalOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await taskService.deleteTask(id);
      toast.success("Task deleted");
      fetchTasks();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      await taskService.updateStatus(task._id, task.status === "completed" ? "pending" : "completed");
      fetchTasks();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <TaskStats stats={stats} />
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {["all", "completed", "pending"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setStatus(tab);
                    setPage(1);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-sm ${
                    status === tab ? "bg-slate-900 text-white" : "border text-slate-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search tasks..."
                className="rounded-lg border px-3 py-1.5 text-sm"
              />
              <button
                onClick={() => {
                  setEditingTask(null);
                  setModalOpen(true);
                }}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"
              >
                New Task
              </button>
            </div>
          </div>
        </div>

        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={(task) => {
            setEditingTask(task);
            setModalOpen(true);
          }}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />

        <div className="flex justify-end gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-2 py-1.5 text-sm text-slate-600">
            Page {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <TaskFormModal
        open={modalOpen}
        task={editingTask}
        loading={saving}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleCreateOrUpdate}
      />
    </DashboardLayout>
  );
}
