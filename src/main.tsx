// ============================================================
// main.tsx - Application Entry Point
// ============================================================
// This is where React starts!
// 1. Import React and ReactDOM (the library that renders to HTML)
// 2. Import App component (the root/main component)
// 3. Import global styles (colors, layout, fonts)
// 4. Tell React to render App into the DOM (the actual HTML page)
// ============================================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

// Find the <div id="root"></div> in index.html
// Render our App component inside it
// React.StrictMode highlights potential problems (development only)
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
