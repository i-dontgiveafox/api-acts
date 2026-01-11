import React, { useState } from "react";
import axios from "axios";

export default function MessageInput({ roomId, token, onSend }) {
  const [text, setText] = useState("");

  const sendMessage = async () => {
    if (!text.trim() || !roomId) return;
    try {
      await axios.post(
        `http://localhost:3000/chat/rooms/${roomId}/messages`,
        { text, username: "You" }, // For now, username is static, can replace later
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setText("");
      onSend(roomId); // refresh messages
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        className="flex-1 px-3 py-2 rounded border border-gray-300"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button onClick={sendMessage} className="bg-blue-500 text-white px-4 rounded">
        Send
      </button>
    </div>
  );
}
