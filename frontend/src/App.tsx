import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://127.0.0.1:5000");

function App() {
  const [username, setUsername] = useState("");
  const [tempName, setTempName] = useState("");

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<
    { user: string; text: string; time: string }[]
  >([]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = () => {
    if (message.trim() === "" || username === "") return;

    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const data = {
      user: username,
      text: message,
      time,
    };

    socket.emit("sendMessage", data);
    setMessage("");
  };

  if (!username) {
    return (
      <div className="login">
        <h2>Join Chat</h2>
        <input
          value={tempName}
          onChange={(e) => setTempName(e.target.value)}
          placeholder="Enter your name"
        />
        <button onClick={() => setUsername(tempName)}>Enter</button>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="chat-container">
        <div className="header">💬 Live Chat</div>

        <div className="chat-box">
          {chat.map((msg, i) => {
            const isMe = msg.user === username;

            return (
              <div
                key={i}
                className={`message-row ${isMe ? "me" : "other"}`}
              >
                {!isMe && (
                  <div className="avatar">
                    {msg.user[0].toUpperCase()}
                  </div>
                )}

                <div className="message-bubble">
                  {!isMe && <span className="user">{msg.user}</span>}
                  <p>{msg.text}</p>
                  <span className="time">{msg.time}</span>
                </div>
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>

        <div className="input-box">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button onClick={sendMessage}>➤</button>
        </div>
      </div>
    </div>
  );
}

export default App;