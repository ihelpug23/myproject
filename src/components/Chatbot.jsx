// src/components/HopeChatbot.jsx
import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bolt } from "lucide-react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Chatbot.css";

export default function HopeChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi — I'm Hope, your assistant. How can I help?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async () => {
    const text = (input || "").trim();
    if (!text) return;

    const userMsg = { from: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // ⭐ CORRECT ENDPOINT — FIXED
      const res = await API.post("/chat", { message: text });

      const payload = res.data || {};

      const botMsg = {
        from: "bot",
        text: payload.reply || "Sorry, I couldn't process that.",
      };

      setMessages((m) => [...m, botMsg]);

      // ⭐ If the bot sends a navigation action
      if (payload.action?.type === "navigate") {
        setMessages((m) => [
          ...m,
          {
            from: "bot",
            text: "I found results for you — tap to view.",
            action: payload.action,
          },
        ]);
      }
    } catch (err) {
      console.error("Hope error:", err);
      setMessages((m) => [
        ...m,
        { from: "bot", text: "Sorry — something went wrong." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  const handleAction = (action) => {
    if (!action) return;

    if (action.type === "navigate") {
      navigate(action.url);
      setOpen(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button className="hope-messenger-btn" onClick={() => setOpen(true)}>
          <MessageSquare size={20} />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div className="hope-window">
          <div className="hope-top">
            <div className="hope-title">
              <Bolt size={18} />
              <div>
                <div className="hope-name">Hope</div>
                <div className="hope-sub">AI Assistant</div>
              </div>
            </div>

            <button className="hope-close" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="hope-body" ref={messagesRef}>
            {messages.map((m, i) => (
              <div key={i} className={`hope-msg ${m.from === "user" ? "u" : "b"}`}>
                <div className="msg-text">{m.text}</div>

                {m.action && (
                  <button
                    className="hope-action"
                    onClick={() => handleAction(m.action)}
                  >
                    View results
                  </button>
                )}
              </div>
            ))}

            {loading && (
              <div className="hope-msg b">
                <div className="msg-text">Hope is typing…</div>
              </div>
            )}
          </div>

          <div className="hope-footer">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder="Ask Hope about booking, payments, caregivers..."
            />
            <button className="send-btn" onClick={sendMessage}>
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
