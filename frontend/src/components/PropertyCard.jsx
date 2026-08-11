// components/PropertyCard.jsx
// A single property card. Used in both the buyer and broker views.
// Props decide which buttons are shown:
//  - onMessage                 => for the buyer
//  - broker actions (sold, delete) => for the broker

const typeStyles = {
  home: "bg-brand-50 text-brand-700",
  land: "bg-gold-500/15 text-gold-600",
  flat: "bg-blue-50 text-blue-700",
};

// Format the price into a readable form (Rs 45,00,000)
const formatPrice = (n) => "₹ " + Number(n).toLocaleString("en-IN");

export default function PropertyCard({
  property,
  isBrokerView = false,
  onMessage,
  onRequestSold, // broker: open the modal to pick a buyer before marking sold
  onToggleSold, // broker: mark a sold property available again
  onDelete,
}) {
  const {
    title,
    type,
    description,
    price,
    location,
    image,
    contactNumber,
    isSold,
    soldTo,
  } = property;

  return (
    <div className="card animate-fadeUp overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center text-slate-400">
            No image
          </div>
        )}

        {/* Type badge */}
        <span
          className={`badge absolute left-3 top-3 capitalize ${typeStyles[type]}`}
        >
          {type}
        </span>

        {/* SOLD badge */}
        {isSold && (
          <span className="badge absolute right-3 top-3 bg-ink-900 text-white">
            SOLD
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight text-ink-900">
            {title}
          </h3>
        </div>

        <p className="mb-2 flex items-center gap-1 text-sm text-slate-500">
          📍 {location}
        </p>

        {description && (
          <p className="mb-3 line-clamp-2 text-sm text-slate-600">
            {description}
          </p>
        )}

        <p className="mb-4 text-xl font-bold text-brand-700">
          {formatPrice(price)}
        </p>

        {/* Buyer view: call + message */}
        {!isBrokerView && (
          <div className="flex gap-2">
            <a href={`tel:${contactNumber}`} className="btn-gold flex-1">
              📞 Call
            </a>
            <button onClick={() => onMessage(property)} className="btn-primary flex-1">
              💬 Message
            </button>
          </div>
        )}

        {/* Broker view: sold toggle + delete */}
        {isBrokerView && (
          <>
            {/* If sold, show which buyer it was assigned to */}
            {isSold && soldTo && (
              <p className="mb-3 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-700">
                ✅ Sold to <span className="font-semibold">{soldTo.name}</span>
              </p>
            )}
            {isSold && !soldTo && (
              <p className="mb-3 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-500">
                Sold (not assigned to any buyer)
              </p>
            )}

            <div className="flex gap-2">
              <button
                onClick={() =>
                  // Not sold -> open the modal to pick a buyer
                  // Sold -> make available again (no buyer)
                  isSold ? onToggleSold(property._id) : onRequestSold(property)
                }
                className={isSold ? "btn-ghost flex-1" : "btn-primary flex-1"}
              >
                {isSold ? "↩ Mark available" : "🔒 Lock deal (Sold)"}
              </button>
              <button
                onClick={() => onDelete(property._id)}
                className="btn-ghost !border-red-200 !text-red-600 hover:!bg-red-50"
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
