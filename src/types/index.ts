// ============================================================
// types/index.ts - TypeScript Type Definitions
// ============================================================
// This file defines the data structures (contracts) that our
// app uses. Think of it like a blueprint for what data looks like.
// ============================================================

// Message object structure - represents one message in the chat
// Every message must have these 4 properties
export interface Message {
  id: string;                    // Unique identifier (like "msg-1234567890-0.5")
  sender: 'user' | 'assistant';  // Who sent it: either "user" or "assistant"
  text: string;                  // The actual message content
  timestamp: number;             // When it was sent (milliseconds since 1/1/1970)
}

// VapiState object - represents the current state of the Vapi connection
// This is what gets updated whenever the connection status changes
export interface VapiState {
  isConnected: boolean;           // Are we in an active call? true/false
  isConnecting: boolean;          // Are we trying to connect? true/false
  isSpeaking: boolean;            // Is the AI speaking right now? true/false
  isListening: boolean;           // Is the app listening for user voice? true/false
  error: string | null;           // If something went wrong, what's the error message?
  micPermission: 'granted' | 'denied' | 'prompt' | null;  // Microphone permission status
}
