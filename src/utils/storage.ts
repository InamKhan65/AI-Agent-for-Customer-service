// ============================================================
// storage.ts - Browser LocalStorage Utilities
// ============================================================
// This file handles saving/loading messages to browser's local storage.
// localStorage is built-in browser memory that persists across refreshes.
// So if you close and reopen the browser, your messages are still there!
// ============================================================

import type { Message } from '../types/index';

// Key names for localStorage (like variable names in the browser's memory)
const MESSAGES_STORAGE_KEY = 'vapi_demo_messages';
const MESSAGES_TTL_KEY = 'vapi_demo_messages_ttl';

// Message expiry time: delete messages after 24 hours
// This is for privacy - we don't want old conversations lying around forever
const MESSAGE_EXPIRY_HOURS = 24;

// Export an object with all our storage functions
export const storage = {
  // Save messages to browser memory
  // This is called whenever a new message arrives
  saveMessages: (messages: Message[]): void => {
    try {
      // Convert messages array to JSON string (browser can only store text)
      // JSON.stringify turns objects into text like: [{"id":"msg-123", ...}]
      localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messages));
      
      // Also save the current time, so we can check expiry later
      const now = Date.now();
      localStorage.setItem(MESSAGES_TTL_KEY, now.toString());
    } catch (error) {
      // If storage is full or disabled, just log error and continue
      console.error('Failed to save messages to localStorage:', error);
    }
  },

  // Load messages from browser memory
  // This is called when app starts to restore old messages
  loadMessages: (): Message[] => {
    try {
      // Get the JSON string from browser memory
      const stored = localStorage.getItem(MESSAGES_STORAGE_KEY);
      // Get the timestamp of when messages were saved
      const timestamp = localStorage.getItem(MESSAGES_TTL_KEY);

      // If not found, return empty array (no messages yet)
      if (!stored || !timestamp) return [];

      // Calculate how long the messages have been stored
      const now = Date.now();
      const storedTime = parseInt(timestamp, 10);  // Convert string to number
      const expiryMs = MESSAGE_EXPIRY_HOURS * 60 * 60 * 1000;  // 24 hours in milliseconds

      // If messages are older than 24 hours, delete them (privacy)
      if (now - storedTime > expiryMs) {
        storage.clearMessages();
        return [];
      }

      // Messages are fresh! Convert JSON string back to array of objects
      // JSON.parse does the opposite of JSON.stringify
      return JSON.parse(stored);
    } catch (error) {
      // If something goes wrong (corrupted data, etc), just return empty array
      console.error('Failed to load messages from localStorage:', error);
      return [];
    }
  },

  // Delete all messages from browser memory
  // Called when user clicks "Clear History" button
  clearMessages: (): void => {
    try {
      // Remove both the messages and timestamp from browser memory
      localStorage.removeItem(MESSAGES_STORAGE_KEY);
      localStorage.removeItem(MESSAGES_TTL_KEY);
    } catch (error) {
      console.error('Failed to clear messages:', error);
    }
  },
};
