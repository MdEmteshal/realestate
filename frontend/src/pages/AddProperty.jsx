// pages/AddProperty.jsx
// The broker adds a new property here.
// To keep it simple, images use a URL (no upload).
// On save, we go back to the dashboard.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useProperties from "../customHooks/useProperties";
import useAuth from "../customHooks/useAuth";

export default function AddProperty() {
  const { create } = useProperties();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    type: "home",
    description: "",
    price: "",
    location: "",
    image: "",
    // default to the broker's own number (from signup); they can change it
    contactNumber: user?.phone || "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const result = await create(form);
    setSaving(false);

    // On a fulfilled thunk, the payload contains the property
    if (result?.payload?._id) {
      navigate("/dashboard");
    } else {
      alert(result?.payload || "Something went wrong, please try again.");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-1 font-display text-3xl font-bold text-ink-900">
        Add a property
      </h1>
      <p className="mb-6 text-slate-500">
        Buyers will see these details.
      </p>

      <form onSubmit={handleSubmit} className="card space-y-5 p-6">
        <div>
          <label className="label">Title *</label>
          <input
            className="input"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="2BHK Flat near main road"
            required
          />
        </div>

        {/* Type + Price in one row */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Type *</label>
            <select
              className="input"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="home">Home</option>
              <option value="land">Land</option>
              <option value="flat">Flat</option>
            </select>
          </div>
          <div>
            <label className="label">Price (₹) *</label>
            <input
              className="input"
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="4500000"
              required
            />
          </div>
        </div>

        <div>
          <label className="label">Location *</label>
          <input
            className="input"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Patna, Bihar"
            required
          />
        </div>

        <div>
          <label className="label">Image URL</label>
          <input
            className="input"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://... (link to the property photo)"
          />
          <p className="mt-1 text-xs text-slate-400">
            Tip: paste any image link (for example, from Unsplash).
          </p>
        </div>

        <div>
          <label className="label">Contact number *</label>
          <input
            className="input"
            name="contactNumber"
            value={form.contactNumber}
            onChange={handleChange}
            placeholder="98xxxxxxxx"
            required
          />
        </div>

        <div>
          <label className="label">Description</label>
          <textarea
            className="input h-28 resize-none"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="A few details about the property..."
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="btn-ghost"
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save property"}
          </button>
        </div>
      </form>
    </div>
  );
}
