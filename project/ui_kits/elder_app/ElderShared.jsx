// ElderShared.jsx — shared elder components: cards, big buttons, hero, list rows.
// Elder palette: cream surface, gold primary, ≥18px body, 64px hit targets.

function ElderCard({ children, style = {}, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: '#FFFDF7',
      borderRadius: 22,
      padding: 20,
      boxShadow: '0 4px 14px rgba(20,24,50,0.06)',
      fontFamily: "'Prompt', sans-serif",
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>{children}</div>
  );
}

function EBigButton({ children, variant = 'primary', icon, onClick, full }) {
  const styles = variant === 'primary' ? {
    background: 'linear-gradient(135deg, #F5A623, #C77E0A)',
    color: '#fff',
    boxShadow: '0 10px 24px rgba(245,166,35,0.30)',
  } : variant === 'secondary' ? {
    background: '#fff',
    color: '#14151B',
    border: '2px solid #F5A623',
  } : {
    background: 'transparent',
    color: '#2A2D3A',
  };
  return (
    <button onClick={onClick} style={{
      ...styles,
      border: styles.border || 0,
      cursor: 'pointer',
      fontFamily: "'Prompt', sans-serif",
      fontWeight: 700, fontSize: 22,
      padding: '18px 28px',
      borderRadius: 999,
      minHeight: 64,
      width: full ? '100%' : undefined,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    }}>
      {icon}
      {children}
    </button>
  );
}

function CreditHero({ balance, deltaCopy }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #FFF1D6 0%, #FFD27A 50%, #F5A623 100%)',
      borderRadius: 28,
      padding: '24px 26px',
      boxShadow: '0 14px 36px rgba(245,166,35,0.30)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Prompt', sans-serif",
    }}>
      <div style={{
        position: 'absolute', right: -50, top: -50, width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(255,255,255,0.45), transparent 60%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#7A4D00', letterSpacing: 0.01 }}>
            แต้มปัญญาของคุณ
          </div>
          <div style={{
            fontSize: 56, fontWeight: 700, color: '#1A237E',
            letterSpacing: '-0.03em', lineHeight: 1, marginTop: 6,
          }}>
            {balance.toLocaleString()}
            <span style={{ fontSize: 22, fontWeight: 600, color: '#2A2D3A', marginLeft: 8 }}>แต้ม</span>
          </div>
          {deltaCopy && (
            <div style={{ fontSize: 17, color: '#2A2D3A', marginTop: 10 }}>
              {deltaCopy}
            </div>
          )}
        </div>
        <div style={{
          width: 84, height: 84, borderRadius: '50%', flex: 'none',
          background: 'radial-gradient(circle at 35% 30%, #FFE3A0, #F5A623 70%)',
          border: '3px solid #fff',
          boxShadow: '0 8px 24px rgba(122,77,0,0.30)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#1A237E',
        }}>
          <IconSparkles size={42} fill="#1A237E" />
        </div>
      </div>
    </div>
  );
}

// Service marketplace card (large image + big แลก button)
function ServiceCard({ title, price, accent, icon, onRedeem }) {
  const gradients = {
    blue: 'linear-gradient(135deg,#5A9BD8,#1A4DA0)',
    green: 'linear-gradient(135deg,#8FD4B0,#2E7D5B)',
    plum: 'linear-gradient(135deg,#C19BB8,#7B3E64)',
  };
  return (
    <div style={{
      background: '#FFFDF7',
      borderRadius: 24,
      padding: 18,
      boxShadow: '0 6px 18px rgba(20,24,50,0.06)',
      display: 'flex', flexDirection: 'column', gap: 14,
      fontFamily: "'Prompt', sans-serif",
    }}>
      <div style={{
        width: '100%', height: 130, borderRadius: 18,
        background: gradients[accent] || gradients.blue,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff',
      }}>{icon}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: '#14151B', lineHeight: 1.2 }}>{title}</div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#C77E0A', fontWeight: 700, fontSize: 20 }}>
        <IconSparkles size={20} fill="#C77E0A" /> {price} แต้ม
      </div>
      <EBigButton variant="primary" full onClick={onRedeem}>แลก</EBigButton>
    </div>
  );
}

// Activity / bank timeline row
function TimelineRow({ icon, accent = '#F5A623', title, time, points, last }) {
  return (
    <div style={{
      display: 'flex', gap: 16, alignItems: 'flex-start',
      padding: '14px 0',
      position: 'relative',
      fontFamily: "'Prompt', sans-serif",
    }}>
      {/* vertical line */}
      {!last && (
        <div style={{
          position: 'absolute', left: 23, top: 56, bottom: -10,
          width: 2, background: 'rgba(20,24,50,0.08)',
        }} />
      )}
      <div style={{
        width: 48, height: 48, borderRadius: '50%',
        background: `${accent}26`,
        color: accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flex: 'none', position: 'relative', zIndex: 1,
        border: '2px solid #FFFDF7',
        boxShadow: '0 2px 6px rgba(20,24,50,0.06)',
      }}>{icon}</div>
      <div style={{ flex: 1, paddingTop: 4 }}>
        <div style={{ fontSize: 19, fontWeight: 600, color: '#14151B' }}>{title}</div>
        <div style={{ fontSize: 16, color: '#565A6E', marginTop: 2 }}>{time}</div>
      </div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        color: '#C77E0A', fontWeight: 700, fontSize: 18,
        paddingTop: 8,
      }}>
        <IconSparkles size={16} fill="#C77E0A" />
        +{points}
      </div>
    </div>
  );
}

Object.assign(window, { ElderCard, EBigButton, CreditHero, ServiceCard, TimelineRow });
