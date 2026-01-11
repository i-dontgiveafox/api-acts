import React from "react";

export default function RoomList({ rooms, currentRoom, setCurrentRoom }) {
  return (
    <div className="w-64 bg-white border-r p-4 flex flex-col gap-2">
      <h3 className="font-semibold mb-2">Chat Rooms</h3>
      {rooms.map((room) => (
        <button
          key={room.id}
          className={`p-2 rounded text-left ${currentRoom?.id === room.id ? "bg-blue-500 text-white" : "hover:bg-gray-200"}`}
          onClick={() => setCurrentRoom(room)}
        >
          {room.name}
        </button>
      ))}
    </div>
  );
}
