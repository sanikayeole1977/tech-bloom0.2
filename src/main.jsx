import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Temporary placeholder entry point.
// Replace this file (and add the rest of src/, server/, public/, scripts/)
// with the real Never-Ending Club Registration Portal source.
function Placeholder() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#111',
        color: '#f5f5f5',
        fontFamily: "'Outfit', system-ui, sans-serif",
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 560 }}>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", color: '#ff4d4d', letterSpacing: 2 }}>
          BUG_01 | WORST_UI
        </p>
        <h1 style={{ fontFamily: "'Bungee', cursive", fontSize: '2.2rem', margin: '0.5rem 0 1rem' }}>
          The Never-Ending Club Registration Portal
        </h1>
        <p style={{ opacity: 0.8, lineHeight: 1.6 }}>
          Registration is loading… forever. (The full portal is coming soon.)
        </p>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Placeholder />
  </StrictMode>
);
