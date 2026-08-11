// pages/BuyerListings.jsx
// The buyer sees all available (unsold) properties.
// From here the buyer can call or chat. There is also a type filter.

import { useEffect, useState } from "react";
import useProperties from "../customHooks/useProperties";
import PropertyCard from "../components/PropertyCard";
import ChatModal from "../components/ChatModal";
import Loader from "../components/Loader";

export default function BuyerListings() {
  const { list, loading, loadAll } = useProperties();

  // Which property/broker the chat is open with
  const [chat, setChat] = useState(null); // { property, otherUser }

  // Type filter: all / home / land / flat
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadAll();
  }, []); // eslint-disable-line

  const filtered =
    filter === "all" ? list : list.filter((p) => p.type === filter);

  // On "Message", open the chat - the other side is the broker (property.owner)
  const openChat = (property) => {
    setChat({ property, otherUser: property.owner });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-ink-900">
          Available properties
        </h1>
        <p className="text-slate-500">Call or chat with the broker directly.</p>
      </div>

      {/* Filter chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        {["all", "home", "land", "flat"].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition ${
              filter === t
                ? "bg-brand-600 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader text="Loading properties..." />
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center text-slate-500">
          No properties available right now. Please check back later.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              onMessage={openChat}
            />
          ))}
        </div>
      )}

      {/* Chat popup */}
      <ChatModal
        property={chat?.property}
        otherUser={chat?.otherUser}
        onClose={() => setChat(null)}
      />
    </div>
  );
}
