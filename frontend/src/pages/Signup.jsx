// pages/Signup.jsx
// The signup form. Here you choose a role (broker/buyer).
// If broker, we also take a phone number (the buyer will contact this).

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../customHooks/useAuth";

export default function Signup() {
  const { doSignup, user, loading, error, resetError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer", // default buyer
    phone: "",
  });

  useEffect(() => {
    if (user) {
      navigate(user.role === "broker" ? "/dashboard" : "/listings");
    }
  }, [user, navigate]);

  useEffect(() => () => resetError(), []); // eslint-disable-line

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    doSignup(form);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12">
      <div className="card p-8">
        <h1 className="font-display text-2xl font-bold text-ink-900">
          Create account
        </h1>
        <p className="mb-6 text-sm text-slate-500">
          Get started in just a few seconds.
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Role chooser - two big buttons */}
        <div className="mb-5 grid grid-cols-2 gap-3">
          {["buyer", "broker"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setForm({ ...form, role: r })}
              className={`rounded-xl border-2 px-4 py-3 text-left transition ${
                form.role === r
                  ? "border-brand-600 bg-brand-50"
                  : "border-slate-200 hover:border-brand-200"
              }`}
            >
              <div className="text-lg">{r === "buyer" ? "🔍" : "🏠"}</div>
              <div className="font-semibold capitalize text-ink-900">{r}</div>
              <div className="text-xs text-slate-500">
                {r === "buyer" ? "Find a property" : "Sell a property"}
              </div>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Full name</label>
            <input
              className="input"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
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
              placeholder="At least 6 characters"
              required
            />
          </div>

          {/* Phone is required only for a broker */}
          {form.role === "broker" && (
            <div>
              <label className="label">Contact number</label>
              <input
                className="input"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="98xxxxxxxx"
              />
            </div>
          )}

          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-600">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
