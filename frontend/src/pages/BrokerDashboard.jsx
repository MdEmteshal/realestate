// pages/BrokerDashboard.jsx
// The broker views and manages all their properties here.
// - Button to add a new property
// - On each card: lock the deal (SOLD) -> pick a buyer, or delete
// - Small stats at the top (total / available / sold)

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useProperties from "../customHooks/useProperties";
import PropertyCard from "../components/PropertyCard";
import SoldModal from "../components/SoldModal";
import Loader from "../components/Loader";

export default function BrokerDashboard() {
  const { mine, loading, loadMine, toggleSold, remove } = useProperties();

  // Which property we're marking as sold (for the modal)
  const [soldTarget, setSoldTarget] = useState(null);

  useEffect(() => {
    loadMine();
  }, []); // eslint-disable-line

  // Small stats
  const total = mine.length;
  const sold = mine.filter((p) => p.isSold).length;
  const available = total - sold;

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this?")) remove(id);
  };

  // After picking a buyer in the modal: lock the deal
  const handleConfirmSold = async (buyerId) => {
    await toggleSold(soldTarget._id, buyerId);
    setSoldTarget(null);
    loadMine(); // refresh the list (show the soldTo name)
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900">
            My dashboard
          </h1>
          <p className="text-slate-500">Manage your listings.</p>
        </div>
        <Link to="/add-property" className="btn-primary">
          + Add property
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-3 gap-4">
        {[
          { label: "Total", value: total },
          { label: "Available", value: available },
          { label: "Sold", value: sold },
        ].map((s) => (
          <div key={s.label} className="card p-5 text-center">
            <div className="font-display text-3xl font-bold text-brand-700">
              {s.value}
            </div>
            <div className="text-sm text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Listings */}
      {loading ? (
        <Loader text="Loading your properties..." />
      ) : mine.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="mb-4 text-slate-500">
            You haven't added any properties yet.
          </p>
          <Link to="/add-property" className="btn-primary">
            Add your first property
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              isBrokerView
              onRequestSold={setSoldTarget}
              onToggleSold={toggleSold}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Sold assign modal */}
      <SoldModal
        property={soldTarget}
        onClose={() => setSoldTarget(null)}
        onConfirm={handleConfirmSold}
      />
    </div>
  );
}
