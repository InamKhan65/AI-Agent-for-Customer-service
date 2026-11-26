// ============================================================
// AgentPanel.tsx - Main Control Interface
// ============================================================
// This is the main interactive component that contains:
// - Start/Stop session buttons
// - Real-time connection status display
// - Chat message history
// - Text input box for sending messages
// - Error messages and retry buttons
// ============================================================

import { useState, useCallback } from 'react';
import { ConnectionStatus } from './ConnectionStatus';
import { MessageLog } from './MessageLog';
import type { VapiState, Message } from '../types/index';

// Props interface: everything this component receives from parent (App.tsx)
interface AgentPanelProps {
  state: VapiState;                              // Current connection/status state
  messages: Message[];                           // All messages to display
  onStart: () => Promise<void>;                  // Start call function
  onStop: () => Promise<void>;                   // Stop call function
  onSend: (message: string) => Promise<void>;    // Send text message function
  onClearMessages: () => void;                   // Clear history function
  onRequestMicPermission: () => Promise<boolean>; // Request mic permission function
}

export const AgentPanel = ({
  state,
  messages,
  onStart,
  onStop,
  onSend,
  onClearMessages,
  onRequestMicPermission,
}: AgentPanelProps) => {
  // Text in the input box (what user is typing)
  const [textInput, setTextInput] = useState('');
  
  // Track if we're currently sending a message (to disable send button while sending)
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle "Start Session" button click
  // First checks if microphone permission is granted, asks if not
  // Then calls the onStart function passed from parent
  const handleStart = useCallback(async () => {
    // If not granted yet, request permission from user
    if (state.micPermission !== 'granted') {
      const granted = await onRequestMicPermission();
      if (!granted) return; // User denied, don't start
    }
    // Permission granted, now try to start the call
    await onStart();
  }, [state.micPermission, onStart, onRequestMicPermission]);

  // Handle "Send" button click for text messages
  // Form submission event (also fires on Enter key)
  const handleSend = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault(); // Don't reload page
      
      // Only send if: text is not empty AND not already sending AND call is active
      if (!textInput.trim() || isSubmitting || !state.isConnected) return;

      setIsSubmitting(true);
      try {
        // Send the message via parent function
        await onSend(textInput);
        // Clear the input box after successful send
        setTextInput('');
      } finally {
        setIsSubmitting(false);
      }
    },
    [textInput, isSubmitting, state.isConnected, onSend],
  );

  return (
    <section id="agent-panel" className="agent-panel">
      <div className="panel-container">
        <h2>Interactive Agent</h2>

        {/* SECTION 1: Connection Status Indicator */}
        {/* Shows: Connected/Disconnected status, Mic permission, AI state */}
        <ConnectionStatus state={state} />

        {/* SECTION 2: Error Display */}
        {/* Shows error message if something went wrong, with Retry button */}
        {state.error && (
          <div className="error-banner">
            <p>{state.error}</p>
            {/* Only show Retry if not connecting and not connected */}
            {!state.isConnecting && !state.isConnected && (
              <button
                className="retry-button"
                onClick={handleStart}
                disabled={state.isConnecting}
              >
                Retry
              </button>
            )}
          </div>
        )}

        {/* SECTION 3: Control Buttons */}
        {/* Start and Stop buttons to manage the call */}
        <div className="button-group">
          {/* Start Session Button */}
          {/* Disabled if already connecting or connected */}
          <button
            className="btn btn-primary"
            onClick={handleStart}
            disabled={state.isConnecting || state.isConnected}
          >
            {state.isConnecting ? 'Connecting...' : 'Start Session'}
          </button>

          {/* Stop Session Button */}
          {/* Only enabled if a call is active (connected or connecting) */}
          <button
            className="btn btn-danger"
            onClick={onStop}
            disabled={!state.isConnected && !state.isConnecting}
          >
            Stop Session
          </button>
        </div>

        {/* SECTION 4: Chat Message History */}
        {/* Shows all messages exchanged, with ability to clear them */}
        <MessageLog messages={messages} onClear={onClearMessages} />

        {/* SECTION 5: Text Input Form */}
        {/* User can type and send messages during active call */}
        <form className="text-input-form" onSubmit={handleSend}>
          <div className="input-group">
            {/* Text input box */}
            {/* Disabled when not connected */}
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={
                state.isConnected
                  ? 'Type your message here...'
                  : 'Start a session to send messages'
              }
              disabled={isSubmitting}
              className="text-input"
            />
            
            {/* Send button */}
            {/* Disabled if: call not active, text is empty, or already sending */}
            <button
              type="submit"
              disabled={!textInput.trim() || isSubmitting}
              className="btn btn-send"
            >
              {isSubmitting ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
