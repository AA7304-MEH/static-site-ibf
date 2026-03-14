import { MODULES } from '@/lib/knowledge';

interface HeaderProps {
  activeModule: string;
  onClear: () => void;
}

export default function Header({ activeModule, onClear }: HeaderProps) {
  const mod = MODULES.find(m => m.name === activeModule) || MODULES[0];

  return (
    <div style={{
      padding: '16px 24px',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'rgba(255,255,255,0.02)',
      backdropFilter: 'blur(10px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `${mod.accent}20`,
          border: `1px solid ${mod.accent}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
        }}>{mod.icon}</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15, color: '#e2e8f0' }}>
            ARIA — {mod.name} Assistant
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
            {mod.desc} · Powered by IBF AI
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Active module pill */}
        <div style={{
          padding: '4px 12px', borderRadius: 20,
          background: `${mod.accent}15`,
          border: `1px solid ${mod.accent}30`,
          fontSize: 10, letterSpacing: 1.5,
          color: mod.accent, fontFamily: "'Space Mono', monospace",
        }}>{mod.tag}</div>

        {/* Clear button */}
        <button
          onClick={onClear}
          title="Clear chat"
          style={{
            width: 32, height: 32, borderRadius: 8, border: 'none',
            background: 'rgba(255,255,255,0.05)',
            cursor: 'pointer', color: 'rgba(255,255,255,0.4)',
            fontSize: 14, transition: 'all 0.2s',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255,80,80,0.15)';
            e.currentTarget.style.color = '#ff6b6b';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.4)';
          }}
        >🗑️</button>
      </div>
    </div>
  );
}
