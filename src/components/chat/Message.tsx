interface MessageProps {
  msg: { role: string; content: string; timestamp: Date | number };
  isNew?: boolean;
}

export default function Message({ msg, isNew }: MessageProps) {
  const isUser = msg.role === 'user';

  return (
    <div style={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: 20,
      animation: isNew ? (isUser ? 'slideInRight 0.3s ease' : 'slideInLeft 0.3s ease') : 'none',
      gap: 10,
      alignItems: 'flex-end',
    }}>
      {/* ARIA Avatar */}
      {!isUser && (
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 15, flexShrink: 0,
          boxShadow: '0 0 12px rgba(0,212,255,0.35)',
        }}>⚡</div>
      )}

      <div style={{ maxWidth: '72%' }}>
        {/* Label */}
        <div style={{
          fontSize: 10, color: 'rgba(255,255,255,0.3)',
          marginBottom: 4,
          textAlign: isUser ? 'right' : 'left',
          letterSpacing: 0.5,
          fontFamily: "'Space Mono', monospace",
        }}>
          {isUser ? 'YOU' : 'ARIA'}
        </div>

        {/* Bubble */}
        <div style={{
          background: isUser
            ? 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(168,85,247,0.15))'
            : 'rgba(255,255,255,0.05)',
          border: `1px solid ${isUser ? 'rgba(0,212,255,0.25)' : 'rgba(255,255,255,0.09)'}`,
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          padding: '13px 16px',
          backdropFilter: 'blur(10px)',
        }}>
          <p style={{
            margin: 0, color: '#dde6f0', fontSize: 13.5, lineHeight: 1.7,
            whiteSpace: 'pre-wrap', wordBreak: 'break-word',
            fontFamily: "'Sora', sans-serif",
          }}>
            {msg.content}
          </p>
        </div>

        {/* Timestamp */}
        <div style={{
          fontSize: 10, color: 'rgba(255,255,255,0.2)',
          marginTop: 4, textAlign: isUser ? 'right' : 'left',
        }}>
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(0,212,255,0.3), rgba(168,85,247,0.3))',
          border: '1px solid rgba(0,212,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 15, flexShrink: 0,
        }}>👤</div>
      )}
    </div>
  );
}
