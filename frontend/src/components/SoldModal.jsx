// components/SoldModal.jsx
// When the broker locks the deal (SOLD), they choose which buyer the deal
// was closed with here. The list contains the buyers who messaged about
// this property.
//
// Props:
//   property  -> the property to mark sold
//   onClose   -> close the modal
//   onConfirm -> (buyerId) => lock the deal

import { useEffect, useState } from "react";
import useMessages from "../customHooks/useMessages";

export default function SoldModal({ property, onClose, onConfirm }) {
  const { loadPropertyBuyers } = useMessages();

  const [buyers, setBuyers] = useState([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!property) return;
    (async () => {
      setLoading(true);
      const data = await loadPropertyBuyers(property._id);
      setBuyers(data || []);
      setLoading(false);
    })();
    // eslint-disable-next-line
  }, [property?._id]);

  if (!property) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink-900/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-display text-lg font-semibold text-ink-900">
          Who was the deal closed with?
        </h3>
        <p className="mb-4 text-sm text-slate-500">
          "{property.title}" — pick a buyer. The property will move into that
          buyer's "My Deals".
        </p>

        {loading ? (
          <p className="py-6 text-center text-sm text-slate-400">
            Loading buyers...
          </p>
        ) : buyers.length === 0 ? (
          <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
            No buyer has messaged about this property yet. You can still mark it
            sold without assigning anyone.
          </div>
        ) : (
          <div className="space-y-2">
            {buyers.map((b) => (
              <label
                key={b._id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 transition ${
                  selected === b._id
                    ? "border-brand-600 bg-brand-50"
                    : "border-slate-200 hover:border-brand-200"
                }`}
              >
                <input
                  type="radio"
                  name="buyer"
                  className="accent-brand-600"
                  checked={selected === b._id}
                  onChange={() => setSelected(b._id)}
                />
                <span className="font-medium text-ink-900">{b.name}</span>
              </label>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="btn-ghost">
            Cancel
          </button>
          <button
            onClick={() => onConfirm(selected || null)}
            className="btn-primary"
          >
            🔒 Lock deal
          </button>
        </div>
      </div>
    </div>
  );
}
