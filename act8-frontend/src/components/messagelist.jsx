import React from "react";

export default function MessageList({ messages }) {
  return (
    <div className="flex-1 overflow-y-auto mb-2">
      {messages.map((msg) => (
        <div key={msg.id} className="mb-2">
          <span className="font-semibold">{msg.username}: </span>
          <span>{msg.text}</span>
        </div>
      ))}
    </div>
  );
}
