import "./CaregiverMessages.css";
import API from "../../services/api";
import { useEffect, useState } from "react";

export default function CaregiverMessages() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [selectedUser, setSelectedUser] = useState(""); // receiver id (family)
  const [contacts, setContacts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const load = async () => {
    try {
      // load all messages for this user
      const res = await API.get(`/messages/${user.id}`);
      setMessages(res.data || []);

      // build contacts from messages (unique counterparties)
      const ids = new Set();
      (res.data || []).forEach(m => {
        if (m.sender?.toString() !== user.id) ids.add(m.sender);
        if (m.receiver?.toString() !== user.id) ids.add(m.receiver);
      });

      // optionally load user info for contacts (if needed)
      const contactsArr = Array.from(ids);
      setContacts(contactsArr);
    } catch (err) {
      console.error("Messages load error:", err);
    }
  };

  useEffect(() => { load(); }, []);

  const sendMessage = async () => {
    if (!text.trim() || !selectedUser) return alert("Select contact and write a message.");
    try {
      await API.post("/messages", {
        sender: user.id,
        receiver: selectedUser,
        text
      });
      setText("");
      await load();
    } catch (err) {
      console.error("Send failed", err);
      alert("Send failed");
    }
  };

  return (
    <div className="messages-page">
      <div className="messages-grid">
        <div className="contacts">
          <h3>Contacts</h3>
          {contacts.length === 0 && <p>No contacts yet</p>}
          {contacts.map((c) => (
            <div key={c} className={`contact ${selectedUser === c ? "active":""}`} onClick={() => setSelectedUser(c)}>
              {c}
            </div>
          ))}
        </div>

        <div className="thread">
          <h3>Messages</h3>
          <div className="thread-list">
            {messages.length === 0 && <p>No messages yet.</p>}
            {messages.map(m => (
              <div key={m._id} className={`msg ${m.sender === user.id ? "out" : "in"}`}>
                <div className="meta">{m.sender === user.id ? "You" : m.sender}</div>
                <div className="txt">{m.text}</div>
                <small>{new Date(m.createdAt).toLocaleString()}</small>
              </div>
            ))}
          </div>

          <div className="composer">
            <select value={selectedUser} onChange={(e)=>setSelectedUser(e.target.value)}>
              <option value="">Select contact</option>
              {contacts.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <textarea value={text} onChange={(e)=>setText(e.target.value)} placeholder="Write message..."/>
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
