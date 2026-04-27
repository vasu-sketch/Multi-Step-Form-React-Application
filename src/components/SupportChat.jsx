import React from "react";

export default function SupportChat() {
  return (
    <div className="support-chat">
      <span className="chat-icon">
        {/* Proper outline-style icon */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="7" r="4" />
          <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
        </svg>
      </span>
      <span className="chat-text">Support Chat</span>
    </div>
  );
}