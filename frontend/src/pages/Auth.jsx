import AnimatedBackground from "../components/AnimatedBackground";
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  UserRound,
  Sparkles,
  Eye,
  EyeOff,
  ArrowRight,
  Code2,
  Layers3,
  Users2,
  Rocket,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  name: "",
  email: "",
  password: "",
  role: "student",
  bio: "",
  githubUrl: "",
  portfolioUrl: "",
  location: "",
};

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const features = useMemo(
    () => [
      {
        icon: Users2,
        title: "Find teammates",
        desc: "Connect with developers who match your stack and goals.",
      },
      {
        icon: Layers3,
        title: "Build projects",
        desc: "Launch and manage ideas with a clean collaboration space.",
      },
      {
        icon: Rocket,
        title: "Discover opportunities",
        desc: "Browse hackathons, open-source work, and roles in one feed.",
      },
    ],
    []
  );

  const onChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setShowPassword(false);
    setForm(initialForm);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        await register(form);
      }
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-72px)] overflow-hidden isolate">
      <AnimatedBackground />

      <div className="relative z-10 px-4 py-8">
        <div className="relative mx-auto grid min-h-[calc(100vh-104px)] max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <aside className="hidden lg:block">
            <div className="animate-fade-up rounded-[2.5rem] border border-white/20 bg-white/85 p-8 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/85">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                <Code2 size={13} />
                BuildSpace
              </div>

              <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                A premium space for student developers to build together.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
                Create your profile, find teammates, post projects, and discover
                opportunities in a polished collaboration platform.
              </p>

              <div className="mt-8 grid gap-4">
                {features.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="group rounded-3xl border border-white/20 bg-slate-50/80 p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-slate-950/35 dark:hover:bg-slate-900"
                  >
                    <div className="flex items-start gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                          {title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <section className="relative">
            <div className="mx-auto w-full max-w-xl animate-fade-up rounded-[2.5rem] border border-white/20 bg-white/85 p-5 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/85 sm:p-7">
              <div className="mb-6 flex gap-2 rounded-full bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    mode === "login"
                      ? "bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("register")}
                  className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    mode === "register"
                      ? "bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white"
                      : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  Register
                </button>
              </div>

              <div className="mb-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                  <Sparkles size={13} />
                  {mode === "login" ? "Welcome back" : "Create your profile"}
                </div>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {mode === "login" ? "Sign in to BuildSpace" : "Join BuildSpace"}
                </h2>

                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {mode === "login"
                    ? "Continue to your dashboard, projects, and opportunity feed."
                    : "Set up your developer profile and start collaborating."}
                </p>
              </div>

              {error && (
                <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
                  {error}
                </div>
              )}

              <form onSubmit={submit} className="space-y-4">
                {mode === "register" && (
                  <Field
                    label="Full name"
                    icon={<UserRound size={16} />}
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your name"
                  />
                )}

                <Field
                  label="Email"
                  icon={<Mail size={16} />}
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                />

                <Field
                  label="Password"
                  icon={<Lock size={16} />}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={onChange}
                  placeholder="Enter your password"
                  rightAction={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  }
                />

                {mode === "register" && (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Role"
                        name="role"
                        value={form.role}
                        onChange={onChange}
                        as="select"
                      >
                        <option value="student">Student</option>
                        <option value="mentor">Mentor</option>
                        <option value="recruiter">Recruiter</option>
                      </Field>

                      <Field
                        label="Location"
                        name="location"
                        value={form.location}
                        onChange={onChange}
                        placeholder="City / Country"
                      />
                    </div>

                    <Field
                      label="Bio"
                      name="bio"
                      value={form.bio}
                      onChange={onChange}
                      textarea
                      placeholder="Tell others what you build..."
                    />

                    <Field
                      label="GitHub URL"
                      name="githubUrl"
                      value={form.githubUrl}
                      onChange={onChange}
                      placeholder="https://github.com/yourname"
                    />

                    <Field
                      label="Portfolio URL"
                      name="portfolioUrl"
                      value={form.portfolioUrl}
                      onChange={onChange}
                      placeholder="https://your-portfolio.com"
                    />
                  </>
                )}

                <button
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:scale-[1.01] hover:from-indigo-500 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading
                    ? "Please wait..."
                    : mode === "login"
                    ? "Sign in"
                    : "Create account"}
                  {!loading && <ArrowRight size={16} />}
                </button>
              </form>

              <div className="mt-6 rounded-3xl bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-950/40 dark:text-slate-400">
                {mode === "login" ? (
                  <>
                    New here?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("register")}
                      className="font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200"
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200"
                    >
                      Sign in
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  icon,
  rightAction,
  as = "input",
  textarea = false,
  className = "",
  children,
  ...props
}) {
  const base =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-white";

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>

      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}

        {rightAction && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightAction}
          </span>
        )}

        {textarea ? (
          <textarea
            {...props}
            rows="4"
            className={`${base} ${icon ? "pl-10" : ""} ${rightAction ? "pr-14" : ""} ${className}`}
          />
        ) : as === "select" ? (
          <select
            {...props}
            className={`${base} ${icon ? "pl-10" : ""} ${className}`}
          >
            {children}
          </select>
        ) : (
          <input
            {...props}
            className={`${base} ${icon ? "pl-10" : ""} ${rightAction ? "pr-14" : ""} ${className}`}
          />
        )}
      </div>
    </label>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-indigo-500/40 dark:hover:bg-slate-900">
      <div className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        {label}
      </div>
      <div className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
        {value}
      </div>
    </div>
  );
}