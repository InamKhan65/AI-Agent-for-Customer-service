// ============================================================
// ConnectionStatus.tsx - Status Indicator Component
// ============================================================
// Displays real-time status information:
// - Connection status (Connected/Disconnected/Connecting/Error)
// - Microphone permission status
// - Assistant state (Speaking/Listening/Idle)
// ============================================================

import type { VapiState } from '../types/index';

// Props interface: this component accepts the VapiState object
interface ConnectionStatusProps {
  state: VapiState;
}

export const ConnectionStatus = ({ state }: ConnectionStatusProps) => {
  // Determine what color indicator dot to show based on connection state
  // Red (error) > Yellow (connecting) > Green (connected) > Gray (disconnected)
  const getStatusColor = () => {
    if (state.error) return 'status-error';         // Not connected, error occurred
    if (state.isConnecting) return 'status-connecting'; // In progress...
    if (state.isConnected) return 'status-connected';  // Good! Connected
    return 'status-disconnected';                   // Initial state, not connected
  };

  // Text to show next to the status indicator dot
  const getStatusText = () => {
    if (state.error) return 'Error';
    if (state.isConnecting) return 'Connecting...';
    if (state.isConnected) return 'Connected';
    return 'Disconnected';
  };

  // Show whether browser has microphone permission
  const getMicStatusText = () => {
    if (state.micPermission === 'granted') return 'Microphone: Granted';
    if (state.micPermission === 'denied') return 'Microphone: Denied';
    return 'Microphone: Unknown';  // Not checked yet
  };

  // Show what the AI assistant is currently doing
  const getAssistantStateText = () => {
    if (state.isSpeaking) return 'Assistant Speaking...';  // AI is talking
    if (state.isListening) return 'Listening...';          // Waiting for user input
    if (state.isConnected) return 'Assistant Ready';       // Connected but not speaking
    return 'Idle';                                         // Not connected
  };

  return (
    <div className="connection-status">
      <div className="status-indicators">
        {/* Connection Status with colored dot indicator */}
        <div className="status-item">
          {/* Colored dot that changes based on connection status */}
          <div className={`status-dot ${getStatusColor()}`}></div>
          <span className="status-label">{getStatusText()}</span>
        </div>

        {/* Microphone Permission Status */}
        <div className="status-item">
          <span className="status-label">{getMicStatusText()}</span>
        </div>

        {/* Assistant/AI State */}
        <div className="status-item">
          <span className="status-label">{getAssistantStateText()}</span>
        </div>
      </div>
    </div>
  );
};
