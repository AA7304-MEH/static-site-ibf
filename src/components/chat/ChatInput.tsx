import { useRef } from 'react';

interface ChatInputProps {
  value: string;
  onChange: (val: string) => void;
  onSend: () => void;
  loading: boolean;
}

export default function ChatInput({ value, onChange, onSend, loading }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !loading) onSend();
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
    }
  }

  const canSend = value.trim() && !loading;

  return (
    <div style={{
      padding: '12px 20px 20px',
      display: 'flex', gap: 12, alignItems: 'flex-end',
    }}>
      <div style={{ flex: 1, position: 'relative' }}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask ARIA anything about IBF..."
          rows={1}
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 14,
            padding: '12px 16px',
            color: '#e2e8f0',
            fontSize: 14,
            resize: 'none',
            overflowY: 'auto',
            fontFamily: "'Sora', sans-serif",
            lineHeight: 1.6,
            transition: 'border-color 0.2s, box-shadow 0.2s',
            outline: 'none',
          }}
          onFocus={e => {
            e.target.style.borderColor = 'rgba(0,212,255,0.4)';
            e.target.style.boxShadow = '0 0 0 3px rgba(0,212,255,0.08)';
          }}
          onBlur={e => {
            e.target.style.borderColor = 'rgba(255,255,255,0.12)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>

      <button
        onClick={onSend}
        disabled={!canSend}
        style={{
          width: 46, height: 46,
          borderRadius: 13, border: 'none',
          cursor: canSend ? 'pointer' : 'not-allowed',
          background: canSend
            ? 'linear-gradient(135deg, #00d4ff, #a855f7)'
            : 'rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, transition: 'all 0.2s', flexShrink: 0,
          boxShadow: canSend ? '0 0 20px rgba(0,212,255,0.3)' : 'none',
        }}
        onMouseEnter={e => { if (canSend) e.currentTarget.style.transform = 'scale(1.07)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
        onMouseDown={e => { if (canSend) e.currentTarget.style.transform = 'scale(0.95)'; }}
        onMouseUp={e => { if (canSend) e.currentTarget.style.transform = 'scale(1.07)'; }}
      >
        {loading ? (
          <div style={{
            width: 18, height: 18,
            border: '2px solid rgba(255,255,255,0.3)',
            borderTopColor: 'white',
            borderRadius: '50%',
            animation: 'rotateSpin 0.7s linear infinite',
          }} />
        ) : (
          <span style={{ color: canSend ? 'white' : 'rgba(255,255,255,0.3)', marginTop: -2 }}>↑</span>
        )}
      </button>
    </div>
  );
}
