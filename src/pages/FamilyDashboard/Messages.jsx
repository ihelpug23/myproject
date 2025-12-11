import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "./Messages.css";

export default function Messages() {
  const [messages, setMessages] = useState([]);

  const loadMessages = async () => {
    try {
      const res = await API.get("/messages");
      setMessages(res.data);
    } catch (err) {
      console.error("Messages load error:", err);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div className="messages-page">
      <h2>Your Messages</h2>

      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        messages.map((msg) => (
          <div className="msg-card" key={msg._id}>
            <p><strong>{msg.sender === msg.user ? "You" : msg.sender}</strong></p>
            <p>{msg.text}</p>
            <span>{new Date(msg.createdAt).toLocaleString()}</span>
          </div>
        ))
      )}
    </div>
  );
}
