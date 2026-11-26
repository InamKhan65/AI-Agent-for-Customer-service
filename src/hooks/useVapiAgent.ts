// ============================================================
// useVapiAgent.ts - Vapi SDK Integration Hook
// ============================================================
// This hook manages all communication with Vapi AI service.
// It handles:
// 1. SDK initialization (create Vapi instance)
// 2. Event listeners (detect call start/end, messages, errors)
// 3. Control methods (start, stop, send messages)
// 4. State management (connection status, mic permission, etc.)
//
// Think of this as the "bridge" between React and Vapi servers.
// ============================================================

import { useEffect, useRef, useCallback, useState } from 'react';
import Vapi from '@vapi-ai/web';
import type { VapiState, Message } from '../types/index';

// Main hook - returns all functions and state needed to use Vapi
// Accepts optional callback: when new message arrives from Vapi, call this function
export const useVapiAgent = (onMessageReceived?: (message: Message) => void) => {
  // Reference to Vapi instance - keeps same instance across re-renders
  // Using useRef instead of useState because we don't want re-renders when it changes
  const vapiRef = useRef<Vapi | null>(null);
  
  // State that gets sent to UI components (shows connection status, errors, etc.)
  // Updating this triggers re-renders so UI updates immediately
  const [state, setState] = useState<VapiState>({
    isConnected: false,        // Currently in a call? No
    isConnecting: false,       // Trying to connect? No
    isSpeaking: false,         // Is AI speaking right now? No
    isListening: false,        // Is app listening for user speech? No
    error: null,               // Any error? None
    micPermission: null,       // User allowed microphone? Unknown
  });

  // Initialize Vapi instance once when component mounts
  // This effect runs ONE TIME because dependency array is empty []
  useEffect(() => {
    const initializeVapi = () => {
      try {
        // Get credentials from .env.local
        // import.meta.env is Vite's way of accessing environment variables
        const publicKey = import.meta.env.VITE_VAPI_PUBLIC_KEY as string;
        const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID as string;

        // Validate that keys exist
        if (!publicKey) {
          setState((prev) => ({
            ...prev,
            error: 'Missing VITE_VAPI_PUBLIC_KEY in environment variables',
          }));
          return;
        }

        if (!assistantId) {
          setState((prev) => ({
            ...prev,
            error: 'Missing VITE_VAPI_ASSISTANT_ID in environment variables',
          }));
          return;
        }

        // Create Vapi instance with public key
        // This authenticates with Vapi servers so we can make calls
        vapiRef.current = new Vapi(publicKey);

        // Set up event listeners that respond to Vapi events
        attachEventListeners(vapiRef.current);
      } catch (error) {
        console.error('Failed to initialize Vapi SDK:', error);
        setState((prev) => ({
          ...prev,
          error: 'Failed to load Vapi SDK. Please refresh the page.',
        }));
      }
    };

    initializeVapi();

    // Cleanup function: runs when component unmounts
    // This prevents memory leaks and ensures resources are freed
    return () => {
      if (vapiRef.current) {
        // Remove all event listeners
        detachEventListeners(vapiRef.current);
        // If call is still active, end it gracefully
        if (state.isConnected) {
          vapiRef.current.stop();
        }
      }
    };
  }, []);

  // ============================================================
  // Event Listeners: Respond to Vapi events
  // ============================================================
  // These events are fired by Vapi SDK when certain things happen:
  // - 'call-start': User successfully connected to AI
  // - 'call-end': Call ended (user clicked stop or AI hung up)
  // - 'speech-start': AI started speaking
  // - 'speech-end': AI finished speaking
  // - 'call-start-progress': Currently connecting...
  // - 'call-start-failed': Connection failed (check wallet balance, etc)
  // - 'message': Got a message from user or AI
  // - 'error': Something went wrong
  // ============================================================

  // Set up all event listeners on Vapi instance
  // These listen for Vapi events and update our state accordingly
  const attachEventListeners = (vapi: any) => {
    if (!vapi) return;

    // Event: Successfully connected to Vapi and AI assistant
    // Update state to show: connected=true, no error
    vapi.on('call-start', () => {
      setState((prev) => ({
        ...prev,
        isConnected: true,        // We're in a call now
        isConnecting: false,      // Stopped trying to connect
        error: null,              // No errors
      }));
    });

    // Event: Call ended
    // Could be because user clicked stop, AI ended it, or connection lost
    vapi.on('call-end', () => {
      setState((prev) => ({
        ...prev,
        isConnected: false,
        isConnecting: false,
        isSpeaking: false,
        isListening: false,
      }));
    });

    // Event: AI started speaking (audio coming from AI)
    vapi.on('speech-start', () => {
      setState((prev) => ({
        ...prev,
        isSpeaking: true,       // AI is talking
        isListening: false,     // Not listening to user now
      }));
    });

    // Event: AI finished speaking
    vapi.on('speech-end', () => {
      setState((prev) => ({
        ...prev,
        isSpeaking: false,      // AI stopped talking
        isListening: true,      // Ready to listen to user
      }));
    });

    // Event: Connection in progress (connecting...)
    // This happens before 'call-start' - shows progress to user
    vapi.on('call-start-progress', () => {
      setState((prev) => ({
        ...prev,
        isConnecting: true,
        error: null,
      }));
    });

    // Event: Connection failed
    // Usually due to wallet balance, authentication, or network issues
    vapi.on('call-start-failed', (error: any) => {
      const errorMessage = error?.message || 'Failed to start call';
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: errorMessage,
      }));
    });

    // Event: Runtime error occurred
    // Could be network issue, audio problem, or other runtime problem
    vapi.on('error', (error: any) => {
      const errorMessage = error?.message || 'An error occurred';
      console.error('Vapi error:', error);
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
    });

    // Event: Got a new message
    // This fires when either user's speech is transcribed OR AI sends a response
    vapi.on('message', (message: any) => {
      // Extract message text (Vapi might use different field names)
      const messageContent = message?.message || message?.text || message?.content || '';
      if (!messageContent) return;

      // Figure out who sent this message (user or AI)
      const isUserMessage = message?.role === 'user' || message?.sender === 'user';
      
      // Create message object in our format
      const msg: Message = {
        id: `msg-${Date.now()}-${Math.random()}`,  // Unique ID for each message
        sender: isUserMessage ? 'user' : 'assistant',
        text: messageContent,
        timestamp: Date.now(),
      };
      
      // Call the callback passed from App.tsx to update the message list
      onMessageReceived?.(msg);
    });
  };

  // ============================================================
  // Remove all event listeners when component unmounts
  // This prevents memory leaks and stale event handlers
  // ============================================================
  const detachEventListeners = (vapi: any) => {
    if (!vapi) return;

    try {
      // Turn off all Vapi event listeners
      vapi.off('call-start');
      vapi.off('call-end');
      vapi.off('speech-start');
      vapi.off('speech-end');
      vapi.off('call-start-progress');
      vapi.off('call-start-failed');
      vapi.off('error');
      vapi.off('message');
    } catch (error) {
      console.debug('Error detaching listeners:', error);
    }
  };

  // ============================================================
  // public API Methods - Called from UI components
  // ============================================================

  // Start a new call with the AI assistant
  // This is called when user clicks "Start Session" button
  const start = useCallback(async () => {
    if (!vapiRef.current) {
      setState((prev) => ({
        ...prev,
        error: 'Vapi instance not initialized. Please refresh the page.',
      }));
      return;
    }

    // Don't allow starting if already connected or connecting
    // This prevents duplicate calls
    if (state.isConnected || state.isConnecting) {
      return;
    }

    try {
      setState((prev) => ({
        ...prev,
        isConnecting: true,     // Show "connecting..." state
        error: null,            // Clear any previous errors
      }));

      const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID as string;
      // Call Vapi SDK to start call with this assistant
      await vapiRef.current.start(assistantId);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to start session';
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: errorMessage,
      }));
    }
  }, [state.isConnected, state.isConnecting]);

  // End the current call
  // This is called when user clicks "Stop Session" button
  const stop = useCallback(async () => {
    if (!vapiRef.current || !state.isConnected) return; // Do nothing if not connected

    try {
      // Call Vapi SDK to stop the call
      await vapiRef.current.stop();
      // Update state: we're disconnected now
      setState((prev) => ({
        ...prev,
        isConnected: false,
        isSpeaking: false,
        isListening: false,
        error: null,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to stop session';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
    }
  }, [state.isConnected]);

  // Send a text message during an active call
  // User types message and clicks "Send" button
  const send = useCallback(
    async (message: string) => {
      // Only prevent sending if message is empty
      if (!message.trim()) return;

      try {
        // Create user message object and add it to our local list immediately
        // This makes the UI feel responsive (message appears right away)
        const userMsg: Message = {
          id: `msg-${Date.now()}-${Math.random()}`,
          sender: 'user',
          text: message,
          timestamp: Date.now(),
        };
        // Always add to local UI, regardless of connection status
        onMessageReceived?.(userMsg);

        // Only try to send to Vapi if we're connected
        if (vapiRef.current && state.isConnected) {
          // Send the message to Vapi using Live Call Control
          // Vapi will process it and send back a response
          await vapiRef.current.send({
            type: 'add-message',           // Tell Vapi we're adding a text message
            message: {
              role: 'user',               // It's from the user
              content: message,           // This is what they said
            },
          });
        } else {
          // For testing: show in console if not connected
          console.log('[TEST MODE] Message added locally (not connected to Vapi):', message);
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to send message';
        setState((prev) => ({
          ...prev,
          error: errorMessage,
        }));
      }
    },
    [state.isConnected, onMessageReceived],
  );

  // Request microphone permission from user
  // Browser shows popup: "Allow microphone access?"
  // Must be called before starting voice call
  const requestMicPermission = useCallback(async () => {
    try {
      // Ask browser for access to audio input (the microphone)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Immediately stop the stream (we just wanted to ask permission)
      stream.getTracks().forEach((track) => track.stop());
      // Update state: microphone permission granted
      setState((prev) => ({
        ...prev,
        micPermission: 'granted',
      }));
      return true;  // Tell calling code: success
    } catch (error) {
      // User denied permission or browser doesn't support audio
      setState((prev) => ({
        ...prev,
        micPermission: 'denied',
        error: 'Microphone access denied. Please enable microphone permissions to use voice.',
      }));
      return false; // Tell calling code: failed
    }
  }, []);

  // Clear the current error message
  // Called when user clicks "Retry" button or when new attempt is made
  const clearError = useCallback(() => {
    setState((prev) => ({
      ...prev,
      error: null,
    }));
  }, []);

  // Return all public API methods and state
  // These are what the calling component (App.tsx) receives
  return {
    state,                       // All status info (connected, errors, etc)
    start,                       // Function to start a call
    stop,                        // Function to end a call
    send,                        // Function to send text message
    requestMicPermission,        // Function to ask for microphone access
    clearError,                  // Function to clear error message (unused currently)
  };
};
