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

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/"; // or /login
    };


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
  <div className="flex h-screen bg-[#4A4A4A] text-white">
    {/* Rooms Sidebar */}
    <div className="w-64 bg-[#151B23] border-r border-[#4A4A4A] flex flex-col">
    
    {/* Header */}
    <div className="p-4 border-b border-[#4A4A4A]">
        <h2 className="text-xl font-semibold flex items-center gap-2">
        <i className="bx bxs-comment-dots"></i>
        Chat Rooms
        </h2>
    </div>

    {/* Scrollable rooms list */}
    <div className="flex-1 overflow-y-auto p-4">
    {rooms.map((room) => (
        <div
        key={room.id}
        className={`p-2 rounded mb-2 cursor-pointer transition-colors duration-200 ${
            selectedRoom?.id === room.id
            ? "bg-[#5A5F66] text-white font-semibold"
            : "text-gray-300 hover:bg-[#5A5F66]"
        }`}
        onClick={() => selectRoom(room)}
        >
        <span className="block truncate">{room.name}</span>
        </div>
    ))}
    </div>


    {/* Logout button (fixed at bottom) */}
    <div className="p-4 border-t border-[#4A4A4A]">
        <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 
                    bg-[#333333] hover:bg-red-600 text-white 
                    py-2 rounded transition"
        >
        <i className="bx bx-log-out"></i>
        Logout
        </button>
    </div>
    </div>

    {/* Chat Area */}
    <div className="flex-1 flex flex-col p-4 bg-[#212830]">
      {selectedRoom ? (
        <>
          <h2 className="text-xl font-semibold mb-4 p-3 border-b border-[#333333]">
            {selectedRoom.name}
          </h2>

          {/* Messages */}
            <div className="flex-1 overflow-y-auto mb-2 rounded p-3 bg-[#212830] flex flex-col gap-2">

            {/* 👻 Empty state when no messages */}
            {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400">
                <i className="bx bx-ghost text-6xl mb-3 opacity-70"></i>
                <p className="italic">Uhhh, boo? There’s no one here.</p>
                </div>
            ) : (
                <>
                {messages.map((msg, index) => {
                    const isOwn = msg.username === user?.username;
                    const prevMsg = messages[index - 1];
                    const showName =
                    !isOwn && (!prevMsg || prevMsg.username !== msg.username);

                    const time = msg.createdAt
                    ? new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        })
                    : "";

                    return (
                    <div
                        key={msg.id}
                        className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                    >
                        <div className="flex flex-col max-w-xs break-words">
                        {showName && (
                            <span className="text-xs text-gray-400 mb-1">
                            {msg.username}
                            </span>
                        )}

                        {/* Bubble */}
                        <div
                            className={`px-3 py-2 rounded text-white ${
                            isOwn
                                ? "bg-green-500 rounded-br-none"
                                : "bg-[#5A5F66] rounded-bl-none"
                            }`}
                        >
                            {msg.text}
                        </div>

                        {/* Timestamp */}
                        {time && (
                            <span
                            className={`text-[10px] text-gray-300 mt-0.5 ${
                                isOwn ? "self-end text-right" : "self-start text-left"
                            }`}
                            >
                            {time}
                            </span>
                        )}
                        </div>
                    </div>
                    );
                })}
                <div ref={messagesEndRef} />
                </>
            )}
            </div>


          {/* Typing Indicator */}
          <div className="h-5 text-sm text-gray-300 mb-2">
            {typingUsers.length > 0 &&
              `${typingUsers.join(", ")} ${
                typingUsers.length > 1 ? "are" : "is"
              } typing...`}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
            className="flex-1 rounded px-3 py-2 bg-[#5A5F66] border border-[#777777] text-white 
                        focus:outline-none focus:ring-0 focus:border-[#777777]"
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
              className="bg-green-500 hover:bg-green-700 text-white px-4 py-2 rounded transition"
              onClick={sendMessage}
            >
              Send  <i class='bx bx-send' ></i>
            </button>
          </div>
        </>
      ) : (
        // Landing View
        <div className="flex-1 flex flex-col items-center justify-center text-center relative text-white">
          {/* Ghost bubbles */}
          <div className="absolute inset-0 flex flex-col gap-2 p-4 opacity-10 pointer-events-none">
            <div className="self-start bg-[#6B7280] rounded-full px-4 py-2 w-2/3"></div>
            <div className="self-end bg-[#5A5F66] rounded-full px-4 py-2 w-1/2"></div>
            <div className="self-start bg-[#6B7280] rounded-full px-4 py-2 w-1/4"></div>
            <div className="self-end bg-[#5A5F66] rounded-full px-4 py-2 w-1/3"></div>
          </div>

          <img
            src="https://media.giphy.com/media/hvRJCLFzcasrR4ia7z/giphy.gif"
            alt="waving hand"
            className="w-16 h-16 mb-4"
          />

          <h2 className="text-xl font-semibold mb-2">
            Hello, {user?.username || "there"}. Welcome back!
          </h2>
          <p className="text-gray-300">
            Select a chatroom and send your message to everyone!
          </p>
        </div>
      )}
    </div>
  </div>
);

}

export default Chat;
