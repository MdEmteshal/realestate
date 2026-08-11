// pages/Messages.jsx
// The chat inbox. Same for both roles.
// - Each thread = a conversation with one person about one property
// - Click a thread -> the ChatModal opens, reply from there
//
// The broker replies to buyers from here (two-way chat).

import { useEffect, useState } from "react";
import useMessages from "../customHooks/useMessages";
import ChatModal from "../components/ChatModal";
import Loader from "../components/Loader";

export default function Messages() {
  const { loadThreads } = useMessages();

  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chat, setChat] = useState(null); // { property, otherUser }

  const refreshThreads = async () => {
    setLoading(true);
    const data = await loadThreads();
    setThreads(data || []);
    setLoading(false);
  };

  useEffect(() => {
    refreshThreads();
  }, []); // eslint-disable-line

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-1 font-display text-3xl font-bold text-ink-900">
        Messages
      </h1>
      <p className="mb-6 text-slate-500">
        Tap any chat to continue the conversation.
      </p>

      {loading ? (
        <Loader text="Loading chats..." />
      ) : threads.length === 0 ? (
        <div className="card p-12 text-center text-slate-500">
          No chats yet. Messaging on a property will start a chat here.
        </div>
      ) : (
        <div className="space-y-2">
          {threads.map((t) => (
            <button
              key={t.property._id + t.otherUser._id}
              onClick={() =>
                setChat({ property: t.property, otherUser: t.otherUser })
              }
              className="card flex w-full items-center gap-3 p-4 text-left transition hover:shadow-md"
            >
              {/* Avatar (first letter of the name) */}
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700">
                {t.otherUser.name.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-semibold text-ink-900">
                    {t.otherUser.name}
                  </p>
                  <span className="shrink-0 text-xs text-slate-400">
                    {new Date(t.lastAt).toLocaleDateString("en-IN")}
                  </span>
                </div>
                <p className="truncate text-sm text-slate-500">{t.lastText}</p>
                <span className="mt-1 inline-block text-xs text-brand-600">
                  🏠 {t.property.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Chat popup */}
      <ChatModal
        property={chat?.property}
        otherUser={chat?.otherUser}
        onClose={() => {
          setChat(null);
          refreshThreads(); // update the last message
        }}
      />
    </div>
  );
}
