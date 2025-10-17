import React from "react";

function ChatMessage({ msg }) {

    const isUser = msg.sender === "user";

    return (
        <div className={`message-row ${isUser ? "user" : "bot"}`}>
        <div className={`message-bubble ${isUser ? "user-bubble" : "bot-bubble"}`}>
            <p>{msg.text}</p>
            <span className="time">{msg.time}</span>
        </div>
        </div>
    );    
}

export default ChatMessage;
