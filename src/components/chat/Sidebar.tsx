import { MODULES } from '@/lib/knowledge';

interface SidebarProps {
  activeModule: string;
  onModuleClick: (mod: string) => void;
  chatCount: number;
}

export default function Sidebar({ activeModule, onModuleClick, chatCount }: SidebarProps) {
  return (
    <aside style={{
      width: 260,
      background: 'rgba(255,255,255,0.02)',
      borderRight: '1px solid rgba(255,255,255,0.07)',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, boxShadow: '0 0 20px rgba(0,212,255,0.3)',
            animation: 'pulse 3s ease-in-out infinite',
          }}>⚡</div>
          <div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 14, fontWeight: 700,
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              letterSpacing: 2,
            }}>IBF · ARIA</div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9, letterSpacing: 2 }}>AI ASSISTANT</div>
          </div>
        </div>
        <div style={{
          height: 1,
          background: 'linear-gradient(90deg, rgba(0,212,255,0.3), transparent)',
          marginTop: 16,
        }} />
      </div>

      {/* Modules */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 2, marginBottom: 12, paddingLeft: 4 }}>
          MODULES
        </div>
        {MODULES.map(mod => (
          <button
            key={mod.name}
            onClick={() => onModuleClick(mod.name)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: 10, border: 'none',
              background: activeModule === mod.name ? `${mod.accent}15` : 'transparent',
              cursor: 'pointer', marginBottom: 4,
              borderLeft: activeModule === mod.name ? `2px solid ${mod.accent}` : '2px solid transparent',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              if (activeModule !== mod.name) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            }}
            onMouseLeave={e => {
              if (activeModule !== mod.name) e.currentTarget.style.background = 'transparent';
            }}
          >
            <span style={{ fontSize: 16 }}>{mod.icon}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{
                fontSize: 13, fontWeight: 500,
                color: activeModule === mod.name ? mod.accent : 'rgba(255,255,255,0.7)',
              }}>{mod.name}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{mod.desc}</div>
            </div>
          </button>
        ))}
      </div>

      <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', marginBottom: 24 }} />

      {/* Stats */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: 2, marginBottom: 12, paddingLeft: 4 }}>
          SESSION
        </div>
        <div style={{
          background: 'rgba(0,212,255,0.05)', borderRadius: 10,
          border: '1px solid rgba(0,212,255,0.1)', padding: '12px 14px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Messages</span>
            <span style={{ color: '#00d4ff', fontSize: 11, fontFamily: "'Space Mono', monospace" }}>{chatCount}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Status</span>
            <span style={{ color: '#22c55e', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              Online
            </span>
          </div>
        </div>
      </div>

      {/* Bottom tagline */}
      <div style={{ marginTop: 'auto' }}>
        <div style={{
          padding: '12px', borderRadius: 10,
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', lineHeight: 1.5, textAlign: 'center' }}>
            🚀 IBF is 100% free<br />
            Bridging innovation & opportunity
          </div>
        </div>
      </div>
    </aside>
  );
}
