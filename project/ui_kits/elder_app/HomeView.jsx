// HomeView.jsx — หน้าหลัก. Greeting, credit balance hero, dopamine line,
// quick actions, recent activity.
//
// Model: Elders do NOT record themselves. Youth volunteers visit and record.
// So elder-side quick actions are: "เล่าเรื่องใหม่" (schedule a volunteer to come listen)
// and "ดูเรื่องของฉัน" (browse stories that have been recorded about them).

function HomeView({ onScheduleVisit, onMyStories }) {
  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: '#FFF8F0',
      fontFamily: "'Prompt', sans-serif",
      paddingBottom: 140,
      boxSizing: 'border-box',
    }}>
      {/* header */}
      <div style={{
        padding: '60px 22px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
          <WaiwatLogo size={48} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 16, fontWeight: 500, color: '#565A6E', marginBottom: 2 }}>อรุณสวัสดิ์</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#14151B', letterSpacing: '-0.01em', lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              คุณยายสมศรี 🌾
            </div>
          </div>
        </div>
        <button style={{
          width: 52, height: 52, borderRadius: '50%',
          background: '#fff', border: '2px solid #FFE3A0', cursor: 'pointer',
          color: '#C77E0A',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(20,24,50,0.06)',
          flex: 'none',
        }}>
          <IconBell size={24} strokeWidth={2.5} />
        </button>
      </div>

      {/* credit hero */}
      <div style={{ padding: '0 22px' }}>
        <CreditHero balance={1240} deltaCopy={<>+120 จากการเล่าเรื่องสัปดาห์นี้</>} />
      </div>

      {/* dopamine line — how many people listened today */}
      <div style={{ padding: '20px 22px 0' }}>
        <ElderCard style={{ padding: '20px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 60, height: 60, borderRadius: '50%',
              background: 'rgba(76,175,130,0.18)', color: '#2E7D5B',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none',
              border: '2px solid rgba(76,175,130,0.25)',
            }}>
              <IconUsers size={30} strokeWidth={2.5} />
            </div>
            <div style={{ fontSize: 20, color: '#14151B', lineHeight: 1.45 }}>
              วันนี้มี <b style={{ color: '#2E7D5B', fontSize: 26 }}>47 คน</b><br/>
              ฟังเรื่องของคุณค่ะ
            </div>
          </div>
        </ElderCard>
      </div>

      {/* quick actions */}
      <div style={{ padding: '20px 22px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <EBigButton variant="primary" full onClick={onScheduleVisit}
          icon={<IconUsers size={26} strokeWidth={2.5} />}>
          นัดอาสามาฟังเรื่อง
        </EBigButton>
        <EBigButton variant="secondary" full onClick={onMyStories}
          icon={<IconBook size={26} strokeWidth={2.5} />}>
          ดูเรื่องของฉัน
        </EBigButton>
      </div>

      {/* recent activity */}
      <div style={{ padding: '28px 22px 0' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#565A6E', textTransform: 'uppercase', letterSpacing: 0.06, marginBottom: 12 }}>
          กิจกรรมล่าสุด
        </div>
        <ElderCard style={{ padding: '10px 20px' }}>
          <TimelineRow
            icon={<IconUsers size={22} strokeWidth={2.5} />}
            accent="#2E7D5B"
            title="คนรุ่นใหม่ 47 คนฟังเรื่องของคุณวันนี้"
            time="วันนี้"
            points={47}
          />
          <div style={{ borderTop: '1px dashed rgba(20,24,50,0.08)' }} />
          <TimelineRow
            icon={<IconMic size={22} strokeWidth={2.5} />}
            accent="#F5A623"
            title="น้องอาสามาบันทึกเรื่อง “วันสงกรานต์ 2515”"
            time="เมื่อวานนี้ · 14:30"
            points={50}
            last
          />
        </ElderCard>
      </div>
    </div>
  );
}

window.HomeView = HomeView;
