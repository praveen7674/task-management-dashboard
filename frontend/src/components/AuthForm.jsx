import { useForm } from "react-hook-form";
import { useMemo, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const baseSchema = {
  email: z.string().email("Valid email is required"),
  password: z
    .string()
    .min(8, "At least 8 characters")
    .regex(/[A-Z]/, "Must include an uppercase letter")
    .regex(/[a-z]/, "Must include a lowercase letter")
    .regex(/[0-9]/, "Must include a number")
    .regex(/[^A-Za-z0-9]/, "Must include a special character")
};

const strengthLevels = ["Weak", "Fair", "Good", "Strong", "Very Strong"];

const getPasswordStrength = (password) => {
  if (!password) {
    return { score: 0, label: "Add a password", colorClass: "bg-slate-200", progressClass: "bg-slate-300" };
  }

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  const clampedScore = Math.min(score, 5);
  const label = strengthLevels[Math.max(clampedScore - 1, 0)];
  const progressClass =
    clampedScore <= 1
      ? "bg-red-500"
      : clampedScore <= 2
        ? "bg-amber-500"
        : clampedScore <= 3
          ? "bg-yellow-500"
          : clampedScore <= 4
            ? "bg-emerald-500"
            : "bg-green-600";

  return { score: clampedScore, label, colorClass: "bg-slate-200", progressClass };
};

export default function AuthForm({ mode, onSubmit, loading }) {
  const [showPassword, setShowPassword] = useState(false);
  const schema =
    mode === "register"
      ? z.object({
          name: z.string().min(2, "Name must be at least 2 characters"),
          ...baseSchema
        })
      : z.object({
          email: baseSchema.email,
          password: z.string().min(1, "Password is required")
        });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema)
  });

  const passwordValue = watch("password", "");
  const passwordStrength = useMemo(() => getPasswordStrength(passwordValue), [passwordValue]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-lg backdrop-blur"
    >
      {mode === "register" && (
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
          <input
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-slate-900"
            placeholder="Enter your name"
            {...register("name")}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>
      )}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
        <input
          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-slate-900"
          placeholder="you@example.com"
          {...register("email")}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 pr-20 outline-none transition focus:border-slate-900"
            placeholder={mode === "register" ? "Create a strong password" : "Enter your password"}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {mode === "register" && (
          <div className="mt-2 rounded-xl bg-slate-50 p-3">
            <div className="mb-1 flex items-center justify-between text-xs text-slate-600">
              <span>Password strength</span>
              <span className="font-semibold">{passwordStrength.label}</span>
            </div>
            <div className={`h-2 w-full overflow-hidden rounded-full ${passwordStrength.colorClass}`}>
              <div
                className={`h-full ${passwordStrength.progressClass} transition-all`}
                style={{ width: `${Math.max((passwordStrength.score / 5) * 100, 8)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Use 8+ chars with uppercase, lowercase, number, and special symbol.
            </p>
          </div>
        )}
        {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-slate-900 py-2.5 font-medium text-white transition hover:bg-slate-700 disabled:opacity-60"
      >
        {loading ? "Please wait..." : mode === "register" ? "Create Account" : "Sign In"}
      </button>
    </form>
  );
}
