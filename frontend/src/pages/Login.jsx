// pages/Login.jsx
// The login form. On success we redirect to the dashboard/listings by role.

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../customHooks/useAuth";

export default function Login() {
  const { doLogin, user, loading, error, resetError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  // Redirect as soon as we're logged in
  useEffect(() => {
    if (user) {
      navigate(user.role === "broker" ? "/dashboard" : "/listings");
    }
  }, [user, navigate]);

  // Clear any old error when leaving the page
  useEffect(() => () => resetError(), []); // eslint-disable-line

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    doLogin(form);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16">
      <div className="card p-8">
        <h1 className="font-display text-2xl font-bold text-ink-900">
          Welcome back
        </h1>
        <p className="mb-6 text-sm text-slate-500">
          Log in to open your account.
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••"
              required
            />
          </div>

          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New here?{" "}
          <Link to="/signup" className="font-semibold text-brand-600">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
