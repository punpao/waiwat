// MapView.jsx — สำรวจ tab. Full-bleed map with navigation route to a selected AR Spot,
// floating upload FAB (youth records elders), route summary card, and community impact tiles.
//
// Conceptual model: YOUTH volunteers upload AR content about elders. Elders do not upload.
// The map is a navigation tool — it routes the volunteer to the AR Spot they're heading to.

function MapView({ onOpenSpot, onUpload }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#20305E' }}>
      <MapBackground showRoute={true} />

      {/* top search pill */}
      <div style={{
        position: 'absolute', top: 56, left: 16, right: 16, zIndex: 5,
        display: 'flex', gap: 10, alignItems: 'center',
      }}>
        <WaiwatLogo size={44} />
        <div style={{
          flex: 1, height: 48,
          background: 'rgba(43,62,120,0.82)',
          backdropFilter: 'blur(20px) saturate(140%)',
          WebkitBackdropFilter: 'blur(20px) saturate(140%)',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: 999,
          padding: '0 16px',
          display: 'flex', alignItems: 'center', gap: 8,
          color: 'rgba(255,255,255,0.92)',
          fontFamily: "'Prompt', sans-serif", fontSize: 13.5,
          minWidth: 0,
        }}>
          <IconPin size={16} stroke="#80CBC4" />
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>บางรัก, กรุงเทพฯ</span>
          <span style={{ marginLeft: 'auto', color: '#FFD27A', fontWeight: 600, fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4, flex: 'none' }}>
            <IconSparkles size={12} fill="#FFD27A" /> 12
          </span>
        </div>
        <button style={{
          width: 48, height: 48, borderRadius: 999, border: '1px solid rgba(255,255,255,0.14)', cursor: 'pointer',
          background: 'rgba(43,62,120,0.82)',
          backdropFilter: 'blur(20px) saturate(140%)',
          WebkitBackdropFilter: 'blur(20px) saturate(140%)',
          color: 'white', flex: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconBell size={20} />
        </button>
      </div>

      {/* navigation route summary chip (top, just under search) */}
      <div style={{
        position: 'absolute', top: 116, left: 16, right: 16, zIndex: 5,
        display: 'flex', justifyContent: 'center',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(38,166,154,0.95), rgba(0,121,107,0.95))',
          color: '#fff', fontFamily: "'Prompt', sans-serif",
          padding: '8px 14px 8px 12px', borderRadius: 999,
          display: 'flex', alignItems: 'center', gap: 10,
          fontSize: 13, fontWeight: 500,
          boxShadow: '0 6px 18px rgba(38,166,154,0.45)',
          border: '1px solid rgba(255,255,255,0.18)',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            background: 'rgba(255,255,255,0.20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11 22 2l-9 19-2-8-8-2Z"/>
            </svg>
          </div>
          <span style={{ fontWeight: 700 }}>3 นาที</span>
          <span style={{ opacity: 0.8 }}>·</span>
          <span>800 ม. ไป วัดราชบพิธ</span>
        </div>
      </div>

      {/* AR Spot pins on the map (positioned to match route endpoints in MapBackground) */}
      {/* primary destination — bigger, pulse on */}
      <div style={{ position: 'absolute', top: 232, left: 82, zIndex: 4 }}>
        <button onClick={onOpenSpot} style={{ background: 'transparent', border: 0, cursor: 'pointer', padding: 0 }}>
          <ARSpotPin size={56} />
        </button>
      </div>
      {/* other spots */}
      <div style={{ position: 'absolute', top: 320, left: 260, zIndex: 4 }}>
        <ARSpotPin size={40} active={false} />
      </div>
      <div style={{ position: 'absolute', top: 470, left: 130, zIndex: 4 }}>
        <ARSpotPin size={40} active={false} />
      </div>

      {/* "you are here" puck — origin of route at (200,400 in svg) ≈ left 192, top 388 */}
      <div style={{
        position: 'absolute', top: 388, left: 188, zIndex: 3,
        width: 24, height: 24, borderRadius: '50%',
        background: '#4FC3F7', border: '3px solid #fff',
        boxShadow: '0 0 0 10px rgba(79,195,247,0.20), 0 4px 16px rgba(79,195,247,0.55)',
      }}>
        {/* compass cone */}
        <div style={{
          position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
          width: 0, height: 0,
          borderLeft: '14px solid transparent', borderRight: '14px solid transparent',
          borderBottom: '22px solid rgba(79,195,247,0.45)',
        }} />
      </div>

      {/* Upload FAB — pill-shaped, clearly labelled so it's obvious youth ADD content */}
      <button onClick={onUpload} style={{
        position: 'absolute', right: 16, bottom: 430, zIndex: 6,
        height: 48, padding: '0 16px 0 14px', borderRadius: 999,
        background: 'linear-gradient(135deg, #FFD27A, #F5A623)',
        color: '#7A4D00', border: '2px solid rgba(255,255,255,0.30)',
        cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 8,
        fontFamily: "'Prompt', sans-serif", fontWeight: 700, fontSize: 14,
        boxShadow: '0 10px 28px rgba(245,166,35,0.55)',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        เพิ่ม AR Spot
      </button>

      {/* My location button */}
      <button style={{
        position: 'absolute', right: 18, bottom: 372, zIndex: 6,
        width: 44, height: 44, borderRadius: '50%',
        background: 'rgba(43,62,120,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.14)',
        color: '#80CBC4',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
        </svg>
      </button>

      {/* bottom sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 96, zIndex: 5,
        background: 'rgba(32,48,94,0.92)',
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        borderTop: '1px solid rgba(255,255,255,0.12)',
        padding: '12px 16px 16px',
        color: 'white',
        fontFamily: "'Prompt', sans-serif",
      }}>
        {/* handle */}
        <div style={{
          width: 44, height: 4, borderRadius: 999,
          background: 'rgba(255,255,255,0.30)',
          margin: '0 auto 14px',
        }} />

        {/* Featured destination — route in progress */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(38,166,154,0.18), rgba(38,166,154,0.06))',
          border: '1px solid rgba(38,166,154,0.30)',
          borderRadius: 18,
          padding: '12px 14px',
          display: 'flex', alignItems: 'center', gap: 12,
          marginBottom: 12,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: 'rgba(245,166,35,0.20)', color: '#FFD27A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flex: 'none',
          }}>
            <IconPin size={22} strokeWidth={2.2} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>วัดราชบพิธสถิตมหาสีมาราม</div>
            <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.70)', marginTop: 2 }}>
              เรื่อง “วันสงกรานต์ 2515” โดย คุณตาบุญส่ง · 2:34
            </div>
          </div>
          <button style={{
            background: 'linear-gradient(135deg, #26A69A, #00796B)',
            color: 'white', border: 0, cursor: 'pointer',
            fontFamily: "'Prompt', sans-serif", fontWeight: 700, fontSize: 13,
            padding: '9px 16px', borderRadius: 999,
            display: 'inline-flex', alignItems: 'center', gap: 6,
            boxShadow: '0 4px 12px rgba(38,166,154,0.40)',
          }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11 22 2l-9 19-2-8-8-2Z"/>
            </svg>
            นำทาง
          </button>
        </div>

        {/* Community impact stats */}
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.12, textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.60)', marginBottom: 8 }}>
          ผลกระทบของคุณ
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          <StatTile value="12" label="เรื่องที่อัด" icon={<IconMic size={16} />} />
          <StatTile value="4.5h" label="ชั่วโมงอาสา" icon={<IconClock size={16} />} />
          <StatTile value="800" label="แต้มสะสม" icon={<IconSparkles size={16} fill="#80CBC4" />} />
        </div>
      </div>
    </div>
  );
}

window.MapView = MapView;
