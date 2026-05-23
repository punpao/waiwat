// WaiwatLogo.jsx — the rounded-square brand mark, reusable across both apps.
// Pass `size` to scale; pass `subtle` for a softer border treatment.

function WaiwatLogo({ size = 40, subtle = false }) {
  const r = size * 0.22;
  return (
    <div style={{
      width: size, height: size, borderRadius: r,
      overflow: 'hidden',
      flex: 'none',
      background: '#FFF8F0',
      border: subtle ? '1px solid rgba(20,24,50,0.10)' : `${Math.max(1, size * 0.04)}px solid #1A237E`,
      boxShadow: subtle ? 'none' : '0 4px 12px rgba(20,24,50,0.10)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <img
        src="../../assets/waiwat-logo.png"
        alt="วัยวัฒน์"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>
  );
}

window.WaiwatLogo = WaiwatLogo;
