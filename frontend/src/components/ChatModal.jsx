// components/ChatModal.jsx
// A chat between two people (buyer <-> broker) about a property.
// Messages can flow both ways. It auto-refreshes every 4 seconds so new
// messages appear (simple polling, not websockets).
//
// Props:
//   property   -> the property being discussed
//   otherUser  -> the person on the other side ({ _id, name })
//   onClose    -> to close the modal

import { useEffect, useRef, useState } from "react";
import useMessages from "../customHooks/useMessages";
import useAuth from "../customHooks/useAuth";

export default function ChatModal({ property, otherUser, onClose }) {
  const { user } = useAuth();
  const { loadConversation, sendMessage } = useMessages();

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null); // used to scroll to the bottom

  // Load the conversation
  const refresh = async () => {
    if (!property || !otherUser) return;
    const data = await loadConversation(property._id, otherUser._id);
    setMessages(data || []);
  };

  // Load on open + refresh every 4 seconds
  useEffect(() => {
    if (!property || !otherUser) return;
    refresh();
    const timer = setInterval(refresh, 4000);
    return () => clearInterval(timer);
    // eslint-disable-next-line
  }, [property?._id, otherUser?._id]);

  // Scroll to the bottom when a new message arrives
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Modal is closed
  if (!property || !otherUser) return null;

  const handleSend = async () => {
    if (!text.trim()) return;
    const sent = await sendMessage(property._id, otherUser._id, text.trim());
    if (sent) {
      setText("");
      refresh(); // show my message right away
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink-900/50 p-4"
      onClick={onClose}
    >
      <div
        className="flex h-[32rem] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-brand-50 px-4 py-3">
          <div>
            <p className="font-semibold text-ink-900">{otherUser.name}</p>
            <p className="text-xs text-slate-500">🏠 {property.title}</p>
          </div>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-white"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-2 overflow-y-auto bg-[#f7faf8] p-4">
          {messages.length === 0 ? (
            <p className="mt-8 text-center text-sm text-slate-400">
              No messages yet. Send the first one 👋
            </p>
          ) : (
            messages.map((m) => {
              // My message on the right, the other person's on the left
              const mine = m.sender?._id === user._id;
              return (
                <div
                  key={m._id}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${
                      mine
                        ? "rounded-br-sm bg-brand-600 text-white"
                        : "rounded-bl-sm bg-white text-ink-900 ring-1 ring-slate-100"
                    }`}
                  >
                    {m.text}
                    <div
                      className={`mt-0.5 text-[10px] ${
                        mine ? "text-brand-100" : "text-slate-400"
                      }`}
                    >
                      {new Date(m.createdAt).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 border-t border-slate-100 p-3">
          <input
            className="input"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button onClick={handleSend} className="btn-primary shrink-0 !px-4">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
