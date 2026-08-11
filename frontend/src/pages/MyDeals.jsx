// pages/MyDeals.jsx
// The buyer's properties that a broker assigned to them (when the deal was locked).
// The buyer sees which property became theirs, along with the broker's contact.

import { useEffect } from "react";
import useProperties from "../customHooks/useProperties";
import Loader from "../components/Loader";

const formatPrice = (n) => "₹ " + Number(n).toLocaleString("en-IN");

export default function MyDeals() {
  const { assigned, loading, loadAssigned } = useProperties();

  useEffect(() => {
    loadAssigned();
  }, []); // eslint-disable-line

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-ink-900">
          My deals
        </h1>
        <p className="text-slate-500">
          Properties a broker has locked in your name.
        </p>
      </div>

      {loading ? (
        <Loader text="Loading your deals..." />
      ) : assigned.length === 0 ? (
        <div className="card p-12 text-center text-slate-500">
          No deals yet. Talk to a broker about a property!
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {assigned.map((p) => (
            <div key={p._id} className="card animate-fadeUp overflow-hidden">
              {/* Image */}
              <div className="relative h-44 bg-slate-100">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-slate-400">
                    No image
                  </div>
                )}
                <span className="badge absolute left-3 top-3 bg-brand-600 text-white">
                  🎉 Your deal
                </span>
              </div>

              {/* Body */}
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-500">📍 {p.location}</p>
                <p className="my-2 text-xl font-bold text-brand-700">
                  {formatPrice(p.price)}
                </p>

                {/* Broker info */}
                <div className="rounded-xl bg-brand-50 p-3 text-sm">
                  <p className="text-slate-600">
                    Broker:{" "}
                    <span className="font-semibold text-ink-900">
                      {p.owner?.name}
                    </span>
                  </p>
                  {p.owner?.phone && (
                    <a
                      href={`tel:${p.owner.phone}`}
                      className="mt-2 inline-flex text-brand-700 underline"
                    >
                      📞 {p.owner.phone}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
