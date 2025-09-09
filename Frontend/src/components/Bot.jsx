import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message to backend
  const sendMessage = async () => {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4002/bot/v1/message",
        { text: input }
      );

      if (res.status === 201) {
        setMessages((prev) => [
          ...prev,
          { sender: "user", text: res.data.userMessage },
          { sender: "bot", text: res.data.botMessage }
        ]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
    console.log("User input =", input);

    setInput("");
    setLoading(false);
  };

  // Send on Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* App Header */}
      <header className="w-full bg-green-600 text-white py-3 text-center text-xl font-bold shadow-md">
        BotSpoof
      </header>

      {/* Chat Container */}
      <div className="w-full max-w-80 flex flex-col h-[80vh] bg-white shadow-lg rounded-lg mt-4">
        {/* Chat area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-[75%] p-2 rounded-lg break-words ${
                msg.sender === "user"
                  ? "bg-yellow-200 text-black self-end ml-auto"
                  : "bg-green-200 text-black self-start mr-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}
          {loading && (
            <div className="bg-gray-300 text-gray-700 px-3 py-1 rounded-lg max-w-[75%] self-start">
              Bot is typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="flex border-t p-2">
          <input
            type="text"
            className="flex-1 border rounded-l-lg p-2 outline-none"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={sendMessage}
            className="bg-green-600 text-white px-4 rounded-r-lg hover:bg-green-700 transition-colors"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Bot;

