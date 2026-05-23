// JobsView.jsx — งานอาสา tab. Scrollable list of volunteer jobs paid in Wisdom Credits.

function JobsView() {
  const filters = ['ทั้งหมด', 'ใกล้ฉัน', 'พาไป รพ.', 'ทำความสะอาด', 'สอน'];
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'auto', background: '#20305E', color: '#fff', fontFamily: "'Prompt', sans-serif" }}>
      {/* header */}
      <div style={{ padding: '60px 18px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
            <WaiwatLogo size={44} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.01em' }}>งานอาสา</div>
              <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.62)', marginTop: 2 }}>
                คุณยายๆ คุณตาๆ รออยู่ <span style={{ color: '#80CBC4', fontWeight: 600 }}>14 งาน</span>
              </div>
            </div>
          </div>
          <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.10)', flex: 'none',
          }}>
            <IconUser size={20} />
          </div>
        </div>
      </div>

      {/* filter chips */}
      <div style={{
        display: 'flex', gap: 8, padding: '6px 16px 14px',
        overflowX: 'auto', WebkitOverflowScrolling: 'touch',
      }}>
        {filters.map((f, i) => (
          <div key={f} style={{
            flex: 'none', padding: '8px 16px', borderRadius: 999,
            fontSize: 13, fontWeight: 600, letterSpacing: 0.01,
            background: i === 0 ? '#fff' : 'rgba(255,255,255,0.06)',
            color: i === 0 ? '#1A237E' : 'rgba(255,255,255,0.75)',
            border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.08)',
            cursor: 'pointer',
          }}>{f}</div>
        ))}
      </div>

      {/* job list */}
      <div style={{ padding: '6px 16px 120px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <JobCard
          urgent="3 ชม."
          location="บางรัก"
          distance="800 ม."
          title="ช่วยพาคุณยายไปโรงพยาบาล"
          subtitle="คุณยายสมศรี · นัดหมอ 10:30 น. · รถเข็น"
          reward={200}
        />
        <JobCard
          location="สาทร"
          distance="1.2 กม."
          title="ทำความสะอาดบ้านคุณตาบุญส่ง"
          subtitle="ใช้เวลา 2 ชม. · มีน้ำยาให้ครบ"
          reward={150}
        />
        <JobCard
          location="ปทุมวัน"
          distance="2.4 กม."
          title="พาคุณยายอุไรไปร้านตลาด"
          subtitle="ตลาดสามย่าน · เสาร์เช้า · ของไม่หนัก"
          reward={120}
        />
        <JobCard
          urgent="พรุ่งนี้"
          location="บางรัก"
          distance="950 ม."
          title="สอนคุณตาใช้ LINE หาลูกหลาน"
          subtitle="คุณตาวิชัย · มีโทรศัพท์แล้ว"
          reward={80}
        />
      </div>
    </div>
  );
}

window.JobsView = JobsView;
