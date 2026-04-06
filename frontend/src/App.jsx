import { useEffect, useState, useRef } from "react";
import axios from "axios";

function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [hiddenMessages, setHiddenMessages] = useState([]);
  const bottomRef = useRef();

  const fetchMessages = async () => {
    const res = await axios.get("https://chat-app-ddfw.onrender.com");
    setMessages(res.data);
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 2000);
    return () => clearInterval(interval);
  }, []);

  

  const sendMessage = async () => {
    if (!text.trim()) return;
    await axios.post("https://chat-app-ddfw.onrender.com/messages", { content: text });
    setText("");
    fetchMessages();
  };

  const deleteForEveryone = async (id) => {
    await axios.put(`https://chat-app-ddfw.onrender.com/messages/delete-everyone/${id}`);
    fetchMessages();
  };

  const deleteForMe = (id) => {
    setHiddenMessages(prev => [...prev, id]);
  };

  const pinMessage = async (id) => {
    await axios.put(`https://chat-app-ddfw.onrender.com/messages/pin/${id}`);
    fetchMessages();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #141e30, #243b55)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial"
    }}>

      <div style={{
        width: 400,
        background: "#505a6d",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
      }}>

        <h2 style={{ textAlign: "center" }}>💬 Chat App</h2>

        {/* Pinned */}
        <div style={{
  marginBottom: 15,
  padding: 10,
  background: "#fff3cd",
  borderRadius: 8,
  border: "2px solid gold"
}}>
  <h3 style={{ margin: 0 }}>📌 Pinned Messages</h3>

  {messages.filter(m => m.pinned).length === 0 ? (
    <p style={{ fontSize: 12 }}>No pinned messages</p>
  ) : (
    messages.filter(m => m.pinned).map(msg => (
      <div key={msg._id} style={{
        marginTop: 8,
        padding: 6,
        background: "#73745d",
        borderRadius: 6,
        border: "1px solid #ddd"
      }}>
        {msg.deletedForEveryone ? "🚫 Message Deleted" : msg.content}
      </div>
    ))
  )}
</div>

        {/* Messages */}
        <div style={{
          maxHeight: 250,
          overflowY: "auto",
          marginBottom: 10
        }}>

          {messages
            .filter(msg => !hiddenMessages.includes(msg._id))
            .map((msg) => (
              <div key={msg._id} style={{
                padding: 10,
                marginBottom: 8,
                borderRadius: 8,
                background: msg.pinned ? "#ffeeba" : "#ffffff",
                border: msg.pinned ? "2px solid gold" : "1px solid #ddd"
              }}>

                <div style={{
                  fontWeight: msg.pinned ? "bold" : "normal",
                  color: "#222"
                }}>
                  {msg.deletedForEveryone ? "🚫 Message Deleted" : msg.content}
                </div>

                <small>
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </small>

                <div style={{ marginTop: 5 }}>
                  <button onClick={() => deleteForMe(msg._id)}>
                    Delete for Me
                  </button>

                  <button
                    onClick={() => deleteForEveryone(msg._id)}
                    style={{ marginLeft: 5 }}
                  >
                    Delete for Everyone
                  </button>

                  <button
                    onClick={() => pinMessage(msg._id)}
                    style={{ marginLeft: 5 }}
                  >
                    {msg.pinned ? "Unpin" : "Pin"}
                  </button>
                </div>

              </div>
            ))}

          
        </div>

        {/* Input */}
        <div style={{ display: "flex" }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 6,
              border: "1px solid #ccc"
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              marginLeft: 5,
              padding: "10px 15px",
              background: "#243b55",
              color: "#fff",
              border: "none",
              borderRadius: 6
            }}
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;