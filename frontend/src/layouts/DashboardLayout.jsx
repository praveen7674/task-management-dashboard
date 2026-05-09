import { useAuth } from "../context/AuthContext";

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex flex-wrap max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-slate-900">Task Management Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">Welcome, {user?.name}</span>
            <button onClick={logout} className="rounded-lg border px-3 py-1.5 text-sm">
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}
