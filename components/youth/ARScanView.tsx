'use client'

import React from 'react'
import { YouthTag } from './YouthShared'
import { IconX, IconPlay, IconUser, IconSparkles } from '@/components/shared/Icons'

interface ARScanViewProps {
  revealed: boolean
  onTrigger: () => void
  onDismiss: () => void
}

function ReticleCorner({ pos, rot }: { pos: React.CSSProperties; rot: number }) {
  return (
    <div style={{ position: 'absolute', ...pos, width: 36, height: 36, transform: `rotate(${rot}deg)` }}>
      <svg viewBox="0 0 36 36" fill="none" stroke="#F5A623" strokeWidth="3" strokeLinecap="round">
        <path d="M 4 14 L 4 4 L 14 4" />
      </svg>
    </div>
  )
}

function StoryOverlay({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 7,
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      animation: 'fadein 360ms cubic-bezier(0.34,1.56,0.64,1)',
    }}>
      {/* portrait halo */}
      <div style={{
        position: 'absolute', top: 130, left: '50%', transform: 'translateX(-50%)',
        width: 220, height: 220, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,166,35,0.25), transparent 70%)',
      }} />
      {/* portrait placeholder */}
      <div style={{
        position: 'absolute', top: 170, left: '50%', transform: 'translateX(-50%)',
        width: 140, height: 140, borderRadius: '50%',
        background: 'linear-gradient(135deg, #C77E0A, #7A4D00)',
        border: '3px solid #FFD27A',
        boxShadow: '0 12px 36px rgba(245,166,35,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#FFF8F0',
      }}>
        <IconUser size={60} strokeWidth={1.5} />
      </div>

      {/* glass story sheet */}
      <div style={{
        margin: '0 16px 110px',
        background: 'rgba(17,23,51,0.88)',
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 28, padding: '20px 22px',
        color: 'white', fontFamily: "'Prompt', sans-serif",
        position: 'relative',
      }}>
        <button onClick={onDismiss} style={{
          position: 'absolute', top: -48, right: 0,
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.12)', color: '#fff',
          border: 0, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconX size={20} />
        </button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <YouthTag tone="gold">เรื่องราว · 1972</YouthTag>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>2:34</span>
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, marginTop: 10 }}>คุณตาบุญส่ง วงศ์ทอง</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
          เล่าวิธีตักบาตรพระสมัยก่อน ที่ทำกันทุกเช้าหน้าวัดราชบพิธ
        </div>

        {/* waveform */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, marginTop: 16, height: 36 }}>
          {Array.from({ length: 42 }).map((_, i) => {
            const h = 6 + Math.abs(Math.sin(i * 0.7)) * 28 + (i % 3) * 2
            const active = i < 14
            return (
              <div key={i} style={{
                flex: 1, height: h, borderRadius: 2,
                background: active ? '#F5A623' : 'rgba(255,255,255,0.20)',
              }} />
            )
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
          <button style={{
            width: 52, height: 52, borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFD27A, #F5A623)',
            color: '#7A4D00', border: 0, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 18px rgba(245,166,35,0.45)',
          }}>
            <IconPlay size={22} strokeWidth={2.5} fill="#7A4D00" />
          </button>
          <div style={{ flex: 1, fontSize: 13, color: 'rgba(255,255,255,0.70)' }}>
            ฟังเรื่องราวเพื่อรับ <b style={{ color: '#FFD27A' }}>+30 แต้ม</b>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ARScanView({ revealed, onTrigger, onDismiss }: ARScanViewProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: '#000' }}>
      {/* fake camera feed */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(circle at 30% 40%, #3a2a1a 0%, transparent 60%),
          radial-gradient(circle at 70% 70%, #1a2a3a 0%, transparent 60%),
          linear-gradient(180deg, #1a1814 0%, #0c0a08 100%)
        `,
      }} />
      {/* faked room silhouettes */}
      <svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        <rect x="60" y="180" width="120" height="380" rx="8" fill="rgba(50,40,30,0.6)" />
        <rect x="240" y="280" width="100" height="80" rx="4" fill="rgba(80,60,40,0.5)" stroke="rgba(255,200,120,0.2)" strokeWidth="2" />
        <rect x="20" y="620" width="360" height="40" rx="6" fill="rgba(40,30,20,0.7)" />
        <g fill="rgba(255,220,180,0.15)">
          <circle cx="100" cy="200" r="1.5" /><circle cx="300" cy="350" r="1.2" />
          <circle cx="180" cy="450" r="1.8" /><circle cx="260" cy="500" r="1.1" />
          <circle cx="50" cy="380" r="1.4" /><circle cx="340" cy="220" r="1.6" />
        </g>
      </svg>

      {/* top gradient protection */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 160, background: 'linear-gradient(180deg, rgba(10,15,30,0.85), transparent)', zIndex: 2 }} />
      {/* bottom gradient protection */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 220, background: 'linear-gradient(0deg, rgba(10,15,30,0.85), transparent)', zIndex: 2 }} />

      {/* top label */}
      <div style={{
        position: 'absolute', top: 56, left: 0, right: 0, zIndex: 5,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        color: '#fff', fontFamily: "'Prompt', sans-serif",
      }}>
        <YouthTag tone="gold">AR SCAN · LIVE</YouthTag>
        <div style={{ fontSize: 17, fontWeight: 600 }}>วัดราชบพิธสถิตมหาสีมาราม</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>เล็งกล้องไปยังจุดที่มีหมุดทอง</div>
      </div>

      {revealed ? (
        <StoryOverlay onDismiss={onDismiss} />
      ) : (
        <>
          {/* scan reticle */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 240, height: 240, zIndex: 4,
          }}>
            <ReticleCorner pos={{ top: 0, left: 0 }} rot={0} />
            <ReticleCorner pos={{ top: 0, right: 0 }} rot={90} />
            <ReticleCorner pos={{ bottom: 0, right: 0 }} rot={180} />
            <ReticleCorner pos={{ bottom: 0, left: 0 }} rot={270} />
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 14, height: 14, borderRadius: '50%',
              border: '2px solid rgba(245,166,35,0.85)',
              boxShadow: '0 0 0 8px rgba(245,166,35,0.12)',
            }} />
          </div>

          {/* trigger button */}
          <button onClick={onTrigger} style={{
            position: 'absolute', bottom: 130, left: '50%', transform: 'translateX(-50%)',
            zIndex: 6,
            width: 88, height: 88, borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFD27A, #F5A623)',
            border: '6px solid rgba(255,255,255,0.20)',
            cursor: 'pointer',
            boxShadow: '0 12px 36px rgba(245,166,35,0.55)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#7A4D00',
            fontFamily: "'Prompt', sans-serif", fontWeight: 700, fontSize: 13,
          }}>
            สแกน
          </button>
        </>
      )}
    </div>
  )
}
