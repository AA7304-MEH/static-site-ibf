import { QUICK_PROMPTS } from '@/lib/knowledge';

interface QuickPromptsProps {
  onSelect: (prompt: string) => void;
  disabled: boolean;
}

export default function QuickPrompts({ onSelect, disabled }: QuickPromptsProps) {
  return (
    <div style={{
      padding: '10px 20px',
      display: 'flex', gap: 8, overflowX: 'auto', flexShrink: 0,
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      {QUICK_PROMPTS.map((p, i) => (
        <button
          key={i}
          onClick={() => !disabled && onSelect(p.label)}
          disabled={disabled}
          style={{
            whiteSpace: 'nowrap',
            padding: '6px 14px',
            background: `${p.color}10`,
            border: `1px solid ${p.color}30`,
            borderRadius: 20,
            color: disabled ? 'rgba(255,255,255,0.3)' : `${p.color}`,
            fontSize: 11, cursor: disabled ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            fontFamily: "'Sora', sans-serif",
            opacity: disabled ? 0.5 : 1,
          }}
          onMouseEnter={e => {
            if (!disabled) {
              e.currentTarget.style.background = `${p.color}20`;
              e.currentTarget.style.transform = 'translateY(-1px)';
            }
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = `${p.color}10`;
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {p.icon} {p.label}
        </button>
      ))}
    </div>
  );
}
