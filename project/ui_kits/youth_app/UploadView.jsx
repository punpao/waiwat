// UploadView.jsx — Youth uploads a video of an elder telling a story.
// Triggered from the map "+ เพิ่ม AR Spot" FAB. Sheet-style overlay.
//
// Form fields:
//   - Video upload (with preview)
//   - Elder name (e.g. "คุณตาบุญส่ง วงศ์ทอง")
//   - Story title
//   - Location tag (auto-detected + searchable)
//   - Submit → "ส่งเข้าระบบ AR Processing" (kicks off AI processing)

function UploadView({ onClose }) {
  const [stage, setStage] = React.useState('form'); // 'form' | 'submitted'

  if (stage === 'submitted') {
    return <UploadSubmitted onClose={onClose} />;
  }

  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 100,
      background: '#20305E',
      color: '#fff',
      fontFamily: "'Prompt', sans-serif",
      overflow: 'auto',
      animation: 'sheet-up 360ms cubic-bezier(0.25,1,0.5,1)',
    }}>
      {/* subtle grid backdrop */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage:
          'linear-gradient(rgba(38,166,154,0.05) 1px, transparent 1px),' +
          'linear-gradient(90deg, rgba(38,166,154,0.05) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />

      {/* header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 2,
        padding: '56px 16px 14px',
        background: 'linear-gradient(180deg, rgba(32,48,94,0.95), rgba(32,48,94,0.85))',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={onClose} style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'rgba(255,255,255,0.10)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flex: 'none',
        }}>
          <IconX size={20} />
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 0.12, textTransform: 'uppercase', color: '#FFD27A' }}>
            เพิ่ม AR Spot ใหม่
          </div>
          <div style={{ fontSize: 19, fontWeight: 700, marginTop: 2 }}>
            อัปโหลดเรื่องของคุณยาย/คุณตา
          </div>
        </div>
      </div>

      {/* form */}
      <div style={{ position: 'relative', padding: '18px 16px 120px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <VideoUploadField />

        <Field label="ชื่อผู้เล่า" hint="ตัวอย่าง: คุณตาบุญส่ง วงศ์ทอง">
          <input type="text" placeholder="กรอกชื่อคุณยาย/คุณตา" style={inputStyle} />
        </Field>

        <Field label="หัวข้อเรื่อง" hint="ตัวอย่าง: วันสงกรานต์ที่วัดราชบพิธ 2515">
          <input type="text" placeholder="ตั้งชื่อเรื่องราว" style={inputStyle} />
        </Field>

        <Field label="สถานที่ (AR Spot)" hint="ใช้ตำแหน่งปัจจุบัน หรือเลือกบนแผนที่">
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: 16,
            padding: '12px 14px',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'rgba(245,166,35,0.18)', color: '#FFD27A',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flex: 'none',
            }}>
              <IconPin size={18} strokeWidth={2.2} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 600 }}>วัดราชบพิธสถิตมหาสีมาราม</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: "'Prompt', monospace" }}>
                13.7488°N, 100.4983°E · บางรัก
              </div>
            </div>
            <button style={{
              background: 'rgba(255,255,255,0.10)', color: '#fff',
              border: '1px solid rgba(255,255,255,0.14)', cursor: 'pointer',
              padding: '6px 12px', borderRadius: 999,
              fontFamily: "'Prompt', sans-serif", fontSize: 12, fontWeight: 600,
            }}>เปลี่ยน</button>
          </div>
        </Field>

        <Field label="แท็ก" hint="เลือกหมวดที่ตรงกับเรื่องราว (เลือกได้หลายอัน)">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              ['ประเพณี', true],
              ['อาหาร', false],
              ['ชุมชน', true],
              ['ศาสนา', false],
              ['อาชีพ', false],
              ['เด็กในอดีต', false],
            ].map(([label, active]) => (
              <TagChip key={label} label={label} active={active} />
            ))}
          </div>
        </Field>

        <Field label="คำอธิบายสั้น" hint="ไม่บังคับ — ระบบ AI จะช่วยสร้างจากคลิป">
          <textarea rows={3} placeholder="เพิ่มบริบทให้ผู้ฟังเข้าใจง่ายขึ้น" style={{
            ...inputStyle,
            resize: 'none',
            fontFamily: "'Prompt', sans-serif",
          }} />
        </Field>

        {/* AI processing note */}
        <div style={{
          background: 'rgba(38,166,154,0.10)',
          border: '1px solid rgba(38,166,154,0.30)',
          borderRadius: 16,
          padding: '14px 16px',
          display: 'flex', gap: 12, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'rgba(38,166,154,0.25)', color: '#80CBC4',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flex: 'none',
          }}>
            <IconSparkles size={18} fill="#80CBC4" />
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.85)' }}>
            หลังจากส่งแล้ว ระบบ AR Processing จะใช้เวลาประมาณ <b style={{ color: '#80CBC4' }}>15–30 นาที</b>
            ในการสร้างใบหน้า เสียง และเอฟเฟ็กต์ ARให้พร้อมใช้งานในจุดนี้
          </div>
        </div>

        {/* Submit button */}
        <button onClick={() => setStage('submitted')} style={{
          background: 'linear-gradient(135deg, #FFD27A, #F5A623)',
          color: '#7A4D00', border: 0, cursor: 'pointer',
          fontFamily: "'Prompt', sans-serif", fontWeight: 700, fontSize: 16,
          padding: '16px',
          borderRadius: 999,
          minHeight: 56,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: '0 10px 28px rgba(245,166,35,0.45)',
        }}>
          <IconSparkles size={18} fill="#7A4D00" />
          ส่งเข้าระบบ AR Processing
        </button>

        <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.55)', textAlign: 'center', lineHeight: 1.5 }}>
          เมื่อกดส่ง คุณยืนยันว่าได้รับความยินยอมจากผู้เล่าแล้ว<br/>
          และยอมรับ <span style={{ color: '#80CBC4', fontWeight: 500 }}>เงื่อนไขการแบ่งปันมรดกทางวัฒนธรรม</span>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: 16,
  padding: '14px 16px',
  color: '#fff',
  fontSize: 15,
  fontFamily: "'Prompt', sans-serif",
  outline: 'none',
  boxSizing: 'border-box',
};

function Field({ label, hint, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{label}</div>
      {hint && <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.55)' }}>{hint}</div>}
      <div style={{ marginTop: 4 }}>{children}</div>
    </div>
  );
}

function TagChip({ label, active }) {
  return (
    <button style={{
      padding: '8px 14px', borderRadius: 999,
      background: active ? 'rgba(245,166,35,0.22)' : 'rgba(255,255,255,0.06)',
      color: active ? '#FFD27A' : 'rgba(255,255,255,0.75)',
      border: active ? '1px solid rgba(245,166,35,0.30)' : '1px solid rgba(255,255,255,0.10)',
      fontFamily: "'Prompt', sans-serif", fontSize: 13, fontWeight: 600,
      cursor: 'pointer',
    }}>{label}</button>
  );
}

function VideoUploadField() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>วิดีโอเรื่องราว</div>
      <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.55)' }}>
        แนวตั้ง 30 วินาที – 3 นาที · MP4 / MOV
      </div>
      <div style={{
        marginTop: 4,
        background: 'rgba(255,255,255,0.04)',
        border: '2px dashed rgba(245,166,35,0.40)',
        borderRadius: 18,
        padding: '22px 20px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        textAlign: 'center',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'rgba(245,166,35,0.20)', color: '#FFD27A',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v12M5 12l7-7 7 7"/>
            <path d="M5 19h14"/>
          </svg>
        </div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>แตะเพื่ออัปโหลดวิดีโอ</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.60)' }}>
          ถ่ายใหม่ หรือเลือกจากคลังภาพ
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <button style={btnSmStyle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>
            </svg>
            ถ่ายใหม่
          </button>
          <button style={btnSmStyle}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
            </svg>
            เลือกจากคลัง
          </button>
        </div>
      </div>
    </div>
  );
}

const btnSmStyle = {
  background: 'rgba(255,255,255,0.10)',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.14)',
  borderRadius: 999,
  padding: '6px 12px',
  fontFamily: "'Prompt', sans-serif",
  fontSize: 12.5, fontWeight: 600,
  cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', gap: 6,
};

function UploadSubmitted({ onClose }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 100,
      background:
        'radial-gradient(circle at 50% 30%, rgba(245,166,35,0.25), transparent 60%), #20305E',
      color: '#fff',
      fontFamily: "'Prompt', sans-serif",
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      <div style={{
        width: 120, height: 120, borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 30%, #FFE3A0, #F5A623)',
        border: '4px solid rgba(255,255,255,0.20)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#1A237E',
        boxShadow: '0 16px 48px rgba(245,166,35,0.50)',
        animation: 'fadein 360ms cubic-bezier(0.34,1.56,0.64,1)',
      }}>
        <IconSparkles size={56} fill="#1A237E" />
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, marginTop: 28, letterSpacing: '-0.01em' }}>
        ส่งเรื่องเรียบร้อย!
      </div>
      <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.78)', marginTop: 10, maxWidth: 280, lineHeight: 1.55 }}>
        ระบบ AR Processing กำลังสร้างใบหน้าและเสียง<br/>
        คุณจะได้รับแจ้งเตือนเมื่อพร้อมในจุดนี้
      </div>

      <div style={{
        marginTop: 28,
        background: 'rgba(245,166,35,0.18)', color: '#FFD27A',
        border: '1px solid rgba(245,166,35,0.30)',
        borderRadius: 999,
        padding: '10px 18px',
        display: 'inline-flex', alignItems: 'center', gap: 8,
        fontSize: 15, fontWeight: 700,
      }}>
        <IconSparkles size={16} fill="#FFD27A" />
        +120 แต้มปัญญา (ของคุณยาย)
      </div>

      <button onClick={onClose} style={{
        marginTop: 32,
        background: 'linear-gradient(135deg, #26A69A, #00796B)',
        color: '#fff', border: 0, cursor: 'pointer',
        fontFamily: "'Prompt', sans-serif", fontWeight: 600, fontSize: 16,
        padding: '14px 28px',
        borderRadius: 999,
        boxShadow: '0 8px 22px rgba(38,166,154,0.45)',
      }}>
        กลับสู่แผนที่
      </button>
    </div>
  );
}

window.UploadView = UploadView;
