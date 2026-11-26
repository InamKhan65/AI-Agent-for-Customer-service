// ============================================================
// Hero.tsx - Welcome Landing Section
// ============================================================
// This component displays the top banner of your app:
// - Title: "Vapi AI Assistant Thesis Demo"
// - Description of what the app does
// - "Try the Assistant" button that scrolls to the demo
// ============================================================

export const Hero = () => {
  // When user clicks "Try the Assistant" button, scroll to the agent panel
  // This is smooth scrolling so user sees where they're going
  const handleScroll = () => {
    // Find the agent-panel element by its ID
    const agentPanel = document.getElementById('agent-panel');
    if (agentPanel) {
      // Scroll it into view with smooth animation
      agentPanel.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        {/* Main title */}
        <h1 className="hero-title">Vapi AI Assistant Thesis Demo</h1>
        
        {/* Description of the app */}
        <p className="hero-description">
          Interact with an intelligent voice and text-based AI assistant powered by Vapi. This
          demo showcases advanced conversational AI capabilities designed for research and
          academic evaluation.
        </p>
        
        {/* Subtitle with more info */}
        <p className="hero-subtitle">
          Experience seamless voice and text interaction with state-of-the-art language models.
        </p>
        
        {/* Button that scrolls down to agent panel */}
        <button className="hero-cta" onClick={handleScroll}>
          Try the Assistant
        </button>
      </div>
    </section>
  );
};
