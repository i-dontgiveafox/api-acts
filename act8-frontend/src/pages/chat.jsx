import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:3000"); // backend socket

function Chat() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [typingUsers, setTypingUsers] = useState([]);
  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");
  const messagesEndRef = useRef(null);

  // Scroll to bottom whenever messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(scrollToBottom, [messages]);

  // Load user and fetch rooms once
  useEffect(() => {
    if (!token) return;

    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));

    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://localhost:3000/chat/rooms", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRooms(res.data);
      } catch (err) {
        console.error("Fetch rooms failed:", err);
        alert("Failed to fetch rooms.");
      }
    };
    fetchRooms();
  }, [token]);

  // Socket listeners
  useEffect(() => {
    if (!user) return;

    const handleNewMessage = (msg) => {
      if (selectedRoom && msg.room.id === selectedRoom.id) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    const handleUserTyping = ({ username: typingUser }) => {
      if (typingUser !== user.username && !typingUsers.includes(typingUser)) {
        setTypingUsers((prev) => [...prev, typingUser]);
        setTimeout(() => {
          setTypingUsers((prev) => prev.filter((u) => u !== typingUser));
        }, 2000);
      }
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("userTyping", handleUserTyping);

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("userTyping", handleUserTyping);
    };
  }, [selectedRoom, user, typingUsers]);

  const selectRoom = async (room) => {
    setSelectedRoom(room);
    socket.emit("joinRoom", room.id);

    try {
      const res = await axios.get(
        `http://localhost:3000/chat/rooms/${room.id}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
      alert("Failed to fetch messages.");
    }
  };

  const sendMessage = async () => {
    if (!newMessage || !selectedRoom || !user) return;

    try {
      const res = await axios.post(
        `http://localhost:3000/chat/rooms/${selectedRoom.id}/messages`,
        { text: newMessage, username: user.username },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      socket.emit("sendMessage", res.data);
      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");
    } catch (err) {
      console.error("Message send failed:", err);
      alert("Message failed to send.");
    }
  };

  const handleTyping = () => {
    if (user && selectedRoom) {
      socket.emit("typing", { roomId: selectedRoom.id, username: user.username });
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Rooms */}
      <div className="w-64 bg-white border-r p-4">
        <h2 className="text-xl font-semibold mb-4">Chat Rooms</h2>
        {rooms.map((room) => (
          <div
            key={room.id}
            className={`p-2 rounded mb-2 cursor-pointer ${
              selectedRoom?.id === room.id
                ? "bg-blue-600 text-white font-semibold"
                : "bg-white text-gray-900 hover:bg-gray-100"
            } transition-colors duration-200`}
            onClick={() => selectRoom(room)}
          >
            {room.name}
          </div>
        ))}
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col p-4">
        {selectedRoom ? (
          <>
            <h2 className="text-xl font-semibold mb-4">{selectedRoom.name}</h2>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto mb-2 rounded p-2 bg-white flex flex-col gap-1">
              {messages.map((msg, index) => {
                const isOwn = msg.username === user?.username;
                const prevMsg = messages[index - 1];
                const showName = !isOwn && (!prevMsg || prevMsg.username !== msg.username);

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                  >
                    <div className="flex flex-col max-w-xs break-words">
                      {showName && (
                        <span className="text-xs text-gray-500 mb-1">{msg.username}</span>
                      )}
                      <div
                        className={`px-3 py-2 rounded ${
                          isOwn
                            ? "bg-blue-600 text-white rounded-br-none"
                            : "bg-gray-200 text-gray-900 rounded-bl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Typing */}
            <div className="h-5 text-sm text-gray-500 mb-2">
              {typingUsers.length > 0 &&
                `${typingUsers.join(", ")} ${
                  typingUsers.length > 1 ? "are" : "is"
                } typing...`}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                className="flex-1 border rounded px-3 py-2"
                type="text"
                placeholder="Type a message"
                value={newMessage}
                onChange={(e) => {
                  setNewMessage(e.target.value);
                  handleTyping();
                }}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={sendMessage}
              >
                Send
              </button>
            </div>
          </>
        ) : (
          // Landing view with ghost chat bubbles + waving GIF
          <div className="flex-1 flex flex-col items-center justify-center text-center relative">
            {/* Ghost chat bubbles */}
            <div className="absolute inset-0 flex flex-col gap-2 p-4 opacity-10 pointer-events-none">
              <div className="self-start bg-gray-300 rounded-full px-4 py-2 w-2/3"></div>
              <div className="self-end bg-blue-300 rounded-full px-4 py-2 w-1/2"></div>
              <div className="self-start bg-gray-300 rounded-full px-4 py-2 w-1/4"></div>
              <div className="self-end bg-blue-300 rounded-full px-4 py-2 w-1/3"></div>
            </div>

            {/* Waving GIF / PNG */}
            <img
              src="https://media.giphy.com/media/hvRJCLFzcasrR4ia7z/giphy.gif"
              alt="waving hand"
              className="w-16 h-16 mb-4"
            />

            <h2 className="text-xl font-semibold mb-2">
              Hello {user?.username || "there"}, welcome back!
            </h2>
            <p>Select a chatroom and send your message to everyone.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chat;
