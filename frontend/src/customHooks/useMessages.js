// customHooks/useMessages.js
// All chat API calls in one place. These functions return data,
// and the components keep the state (e.g. ChatModal keeps its conversation).

import API from "../api/axios";

export default function useMessages() {
  // My conversation list (inbox)
  const loadThreads = async () => {
    const { data } = await API.get("/messages/threads");
    return data;
  };

  // All messages of one thread (in chat order)
  const loadConversation = async (propertyId, otherUserId) => {
    const { data } = await API.get(
      `/messages/conversation/${propertyId}/${otherUserId}`
    );
    return data;
  };

  // Send a message. receiverId = who to send to (broker or buyer).
  const sendMessage = async (propertyId, receiverId, text) => {
    try {
      const { data } = await API.post("/messages", {
        propertyId,
        receiverId,
        text,
      });
      return data;
    } catch (err) {
      console.log("Send error:", err.message);
      return null;
    }
  };

  // Which buyers messaged about a property (for sold assignment)
  const loadPropertyBuyers = async (propertyId) => {
    const { data } = await API.get(`/messages/property/${propertyId}/buyers`);
    return data;
  };

  return { loadThreads, loadConversation, sendMessage, loadPropertyBuyers };
}
