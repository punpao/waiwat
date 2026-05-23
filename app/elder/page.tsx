import ElderApp from '@/components/elder/ElderApp'
import Link from 'next/link'

export default function ElderPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(160deg, #FFF1D6 0%, #FFF8F0 60%, #FAF1E1 100%)',
      padding: '40px 20px',
      gap: 32,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Link href="/" style={{
          color: '#565A6E', textDecoration: 'none',
          fontFamily: "'Prompt', sans-serif", fontSize: 14,
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 14px', borderRadius: 999,
          background: 'rgba(20,24,50,0.06)',
          border: '1px solid rgba(20,24,50,0.10)',
        }}>
          ← กลับ
        </Link>
        <div style={{ fontFamily: "'Prompt', sans-serif", color: '#565A6E', fontSize: 14 }}>
          Elder Wisdom Provider App
        </div>
      </div>
      <ElderApp />
    </div>
  )
}
