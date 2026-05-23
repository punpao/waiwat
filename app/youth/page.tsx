import YouthApp from '@/components/youth/YouthApp'
import Link from 'next/link'

export default function YouthPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(160deg, #1A237E 0%, #20305E 60%, #0E1654 100%)',
      padding: '40px 20px',
      gap: 32,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Link href="/" style={{
          color: 'rgba(255,255,255,0.60)', textDecoration: 'none',
          fontFamily: "'Prompt', sans-serif", fontSize: 14,
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 14px', borderRadius: 999,
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}>
          ← กลับ
        </Link>
        <div style={{ fontFamily: "'Prompt', sans-serif", color: 'rgba(255,255,255,0.60)', fontSize: 14 }}>
          Youth Volunteer App
        </div>
      </div>
      <YouthApp />
    </div>
  )
}
