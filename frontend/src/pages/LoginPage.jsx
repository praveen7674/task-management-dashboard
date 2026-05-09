import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthForm from "../components/AuthForm";
import { authService } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/errorMessage";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await authService.login(values);
      login(response.data.data);
      toast.success("Welcome back");
      navigate("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-100 via-white to-slate-200 p-4">
      <div className="w-full max-w-md">
        <h2 className="mb-2 text-center text-3xl font-bold text-slate-900">Welcome Back</h2>
        <p className="mb-6 text-center text-sm text-slate-600">Sign in to continue managing your tasks.</p>
        <AuthForm mode="login" onSubmit={onSubmit} loading={loading} />
        <p className="mt-4 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-medium text-slate-900">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
