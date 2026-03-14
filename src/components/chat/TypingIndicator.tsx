export default function TypingIndicator() {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 20,
      animation: 'slideInLeft 0.3s ease',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: '50%',
        background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, boxShadow: '0 0 12px rgba(0,212,255,0.35)',
        animation: 'pulse 1.5s ease-in-out infinite',
      }}>⚡</div>

      <div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 4, fontFamily: "'Space Mono', monospace" }}>
          ARIA
        </div>
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.09)',
          borderRadius: '18px 18px 18px 4px',
          padding: '13px 18px',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 7, height: 7, borderRadius: '50%',
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              animation: 'bounce 1.2s infinite',
              animationDelay: `${i * 0.2}s`,
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}
