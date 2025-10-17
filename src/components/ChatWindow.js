import React, { useState, useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';

function ChatWindow() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const chatEndRef = useRef(null);

    useEffect(() => {
        // Scroll to the bottom when messages change
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (input.trim() === "") return;

        const userMessage = {
            id: Date.now(),
            sender: "user",
            text: input,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // Simulate bot reply after a delay
        setTimeout(() => {
        const botMessage = {
            id: Date.now() + 1,
            text: "Bot says: " + randomReply(),
            sender: "bot",
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMessage]);
        }, 800);
    };

    const randomReply = () => {
    const replies = [
      "Hello there! 👋",
      "How’s your day going?",
      "That’s interesting!",
      "Tell me more!",
      "Haha, nice one! 😂",
      "I'm just a simple bot 🤖"
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  };

  return (
    <div className="chat-container">
      <div className="chat-box">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} msg={msg} />
        ))}
        <div ref={chatEndRef}></div>
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatWindow;