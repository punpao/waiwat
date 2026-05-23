'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(160deg, #1A237E 0%, #20305E 40%, #2E7D5B 100%)',
      padding: '40px 24px',
      fontFamily: "'Prompt', sans-serif",
    }}>
      {/* Logo + name */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginBottom: 56 }}>
        <div style={{
          width: 96, height: 96, borderRadius: 22,
          overflow: 'hidden',
          border: '3px solid #1A237E',
          boxShadow: '0 16px 48px rgba(0,0,0,0.30)',
        }}>
          <Image src="/waiwat-logo.png" alt="วัยวัฒน์" width={96} height={96} style={{ objectFit: 'cover' }} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }}>วัยวัฒน์</div>
          <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>Waiwat — Living AR Heritage</div>
        </div>
      </div>

      {/* App cards */}
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center', width: '100%', maxWidth: 600 }}>
        <Link href="/youth" style={{ textDecoration: 'none', flex: '1 1 240px', minWidth: 0 }}>
          <div style={{
            background: 'rgba(32,48,94,0.80)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(79,195,247,0.25)',
            borderRadius: 28, padding: '32px 28px',
            boxShadow: '0 12px 36px rgba(0,0,0,0.25)',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: 'linear-gradient(135deg, #4FC3F7, #1A237E)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 18,
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6v15l6-3 6 3 6-3V3l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/>
              </svg>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 8 }}>Youth App</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.55 }}>
              แอปสำหรับอาสาสมัคร<br/>สำรวจ · AR Scan · งานอาสา
            </div>
            <div style={{
              marginTop: 20,
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(79,195,247,0.15)', color: '#80CBC4',
              padding: '6px 14px', borderRadius: 999,
              fontSize: 13, fontWeight: 600,
            }}>
              เปิดแอปอาสาสมัคร →
            </div>
          </div>
        </Link>

        <Link href="/elder" style={{ textDecoration: 'none', flex: '1 1 240px', minWidth: 0 }}>
          <div style={{
            background: 'rgba(255,248,240,0.92)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(245,166,35,0.30)',
            borderRadius: 28, padding: '32px 28px',
            boxShadow: '0 12px 36px rgba(0,0,0,0.15)',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: 'linear-gradient(135deg, #FFD27A, #F5A623)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 18,
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7A4D00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>
              </svg>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#14151B', marginBottom: 8 }}>Elder App</div>
            <div style={{ fontSize: 14, color: '#565A6E', lineHeight: 1.55 }}>
              แอปสำหรับผู้อาวุโส<br/>หน้าหลัก · ธนาคารปัญญา · แลกแต้ม
            </div>
            <div style={{
              marginTop: 20,
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(245,166,35,0.18)', color: '#C77E0A',
              padding: '6px 14px', borderRadius: 999,
              fontSize: 13, fontWeight: 600,
            }}>
              เปิดแอปผู้อาวุโส →
            </div>
          </div>
        </Link>
      </div>

      <div style={{ marginTop: 40, fontSize: 13, color: 'rgba(255,255,255,0.40)', textAlign: 'center' }}>
        Sub-brand of Hack for Rights · National Human Rights Commission of Thailand
      </div>
    </div>
  )
}
