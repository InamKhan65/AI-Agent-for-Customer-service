// ============================================================
// MessageLog.tsx - Chat Message History Display
// ============================================================
// Shows all messages exchanged between user and AI:
// - Each message shows sender (You / Assistant)
// - Message text content
// - Timestamp when the message was sent
// - Auto-scrolls to newest messages
// - "Clear History" button to delete all messages
// ============================================================

import { useEffect, useRef } from 'react';
import type { Message } from '../types/index';

// Props interface
interface MessageLogProps {
  messages: Message[];      // Array of all messages to display
  onClear: () => void;      // Callback when user clicks "Clear History"
}

export const MessageLog = ({ messages, onClear }: MessageLogProps) => {
  // Reference to a hidden div at the end of the message list
  // Used to scroll the view to the latest message automatically
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message whenever messages array changes
  // This keeps the newest message visible (good UX)
  useEffect(() => {
    // Scroll the hidden div into view (which is at the bottom)
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // If no messages yet, show empty state
  if (messages.length === 0) {
    return (
      <div className="message-log empty">
        <p>No messages yet. Start a session to begin chatting.</p>
      </div>
    );
  }

  return (
    <div className="message-log-container">
      {/* Scrollable container for messages */}
      <div className="message-log">
        {/* Loop through all messages and display each one */}
        {messages.map((msg) => (
          <div key={msg.id} className={`message message-${msg.sender}`}>
            {/* Show who sent the message (You if user, Assistant if AI) */}
            <div className="message-sender">{msg.sender === 'user' ? 'You' : 'Assistant'}</div>
            
            {/* The actual message text */}
            <div className="message-text">{msg.text}</div>
            
            {/* Timestamp - format like "12:34" */}
            <div className="message-time">
              {new Date(msg.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
          </div>
        ))}
        
        {/* Hidden div used for auto-scrolling to latest message */}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Button to clear all messages from browser memory */}
      <button className="clear-button" onClick={onClear}>
        Clear History
      </button>
    </div>
  );
};
