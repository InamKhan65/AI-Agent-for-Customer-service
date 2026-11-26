import { useState, useRef, useEffect } from 'react';
import type { VapiState, Message } from '../types/index';

interface ChatWidgetProps {
  state: VapiState;
  messages: Message[];
  onStart: () => Promise<void>;
  onStop: () => Promise<void>;
  onSend: (message: string) => Promise<void>;
  onRequestMicPermission: () => Promise<boolean>;
}

export const ChatWidget = ({
  state,
  messages,
  onStart,
  onStop,
  onSend,
  onRequestMicPermission,
}: ChatWidgetProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [textInput, setTextInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleStart = async () => {
    if (state.micPermission !== 'granted') {
      const granted = await onRequestMicPermission();
      if (!granted) return;
    }
    await onStart();
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || isSubmitting || !state.isConnected) return;
    setIsSubmitting(true);
    try {
      await onSend(textInput);
      setTextInput('');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 90,
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--gold) 0%, #b8943e 100%)',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        }}
        title="Open AI Assistant"
      >
        💬
      </button>
    );
  }

  return (
    <div className="chat-widget">
      <div className="chat-header">
        <span>Vapi AI Assistant</span>
        <button className="chat-close" onClick={() => setIsOpen(false)}>
          ✕
        </button>
      </div>

      <div className="chat-status">
        {state.isConnected ? '🟢 Connected' : state.isConnecting ? '🟡 Connecting...' : state.error ? '🔴 Error' : '⚫ Disconnected'}
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div style={{ color: 'var(--muted)', fontSize: '12px', textAlign: 'center' }}>
            No messages yet. Start a session to begin chatting.
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.sender}`}>
              {msg.text}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        {!state.isConnected ? (
          <button
            onClick={handleStart}
            disabled={state.isConnecting}
            style={{
              width: '100%',
              padding: '8px 12px',
              background: 'var(--gold)',
              border: 'none',
              borderRadius: '4px',
              color: 'var(--dark)',
              fontWeight: 700,
              cursor: state.isConnecting ? 'not-allowed' : 'pointer',
              fontSize: '12px',
            }}
          >
            {state.isConnecting ? 'Connecting...' : 'Start Call'}
          </button>
        ) : (
          <>
            <form onSubmit={handleSend} style={{ display: 'flex', gap: '6px', flex: 1 }}>
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Type a message..."
                className="chat-input"
                disabled={isSubmitting}
              />
              <button type="submit" className="chat-send" disabled={isSubmitting || !textInput.trim()}>
                Send
              </button>
            </form>
            <button
              onClick={onStop}
              style={{
                padding: '8px 12px',
                background: 'var(--red)',
                border: 'none',
                borderRadius: '4px',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 700,
              }}
              title="End call"
            >
              ⏹
            </button>
          </>
        )}
      </div>
    </div>
  );
};
