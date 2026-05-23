'use client'

import React from 'react'
import { IconPin, IconSparkles, IconAmbulance } from '@/components/shared/Icons'

// ─── Tag chip ───────────────────────────────────────────────────────────────

type TagTone = 'neutral' | 'gold' | 'teal' | 'danger' | 'sage'

const tagStyles: Record<TagTone, { bg: string; fg: string }> = {
  neutral: { bg: 'rgba(255,255,255,0.10)', fg: 'rgba(255,255,255,0.80)' },
  gold:    { bg: 'rgba(245,166,35,0.18)',  fg: '#FFD27A' },
  teal:    { bg: 'rgba(38,166,154,0.20)',  fg: '#80CBC4' },
  danger:  { bg: 'rgba(214,69,69,0.18)',   fg: '#FFB1B1' },
  sage:    { bg: 'rgba(76,175,130,0.22)',  fg: '#A0D8B8' },
}

export function YouthTag({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: TagTone }) {
  const { bg, fg } = tagStyles[tone]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      background: bg, color: fg,
      fontSize: 11, fontWeight: 600, letterSpacing: 0.02,
      padding: '4px 10px', borderRadius: 999,
      fontFamily: "'Prompt', sans-serif",
    }}>{children}</span>
  )
}

// ─── Glass panel ─────────────────────────────────────────────────────────────

export function GlassPanel({ children, style = {}, border = true }: {
  children: React.ReactNode; style?: React.CSSProperties; border?: boolean
}) {
  return (
    <div style={{
      background: 'rgba(17,23,51,0.72)',
      backdropFilter: 'blur(20px) saturate(140%)',
      WebkitBackdropFilter: 'blur(20px) saturate(140%)',
      border: border ? '1px solid rgba(255,255,255,0.10)' : 'none',
      borderRadius: 20,
      boxShadow: '0 12px 36px rgba(0,0,0,0.45)',
      color: '#fff',
      ...style,
    }}>{children}</div>
  )
}

// ─── AR Spot pin ──────────────────────────────────────────────────────────────

export function ARSpotPin({ size = 56, active = true }: { size?: number; active?: boolean }) {
  return (
    <div style={{
      position: 'relative', width: size * 1.8, height: size * 1.8,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {active && (
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,166,35,0.55), transparent 70%)',
          animation: 'ar-pulse 2s cubic-bezier(0.25,1,0.5,1) infinite',
        }} />
      )}
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 25%, #FFE3A0, #F5A623 65%, #C77E0A)',
        border: '2.5px solid #1A237E',
        boxShadow: '0 8px 24px rgba(245,166,35,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#1A237E', position: 'relative', zIndex: 2,
      }}>
        <IconPin size={size * 0.5} strokeWidth={2.5} />
      </div>
    </div>
  )
}

// ─── Job card ─────────────────────────────────────────────────────────────────

interface JobCardProps {
  urgent?: string
  location: string
  distance: string
  title: string
  subtitle?: string
  reward: number
  onAccept?: () => void
}

export function JobCard({ urgent, location, distance, title, subtitle, reward, onAccept }: JobCardProps) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #3D5198, #2B3E78)',
      border: '1px solid rgba(255,255,255,0.14)',
      borderRadius: 18,
      padding: 16,
      display: 'flex', gap: 14,
      boxShadow: '0 10px 24px rgba(15,25,60,0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
      color: '#fff',
      fontFamily: "'Prompt', sans-serif",
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: 'rgba(245,166,35,0.18)',
        color: '#FFD27A',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <IconAmbulance size={26} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {urgent && <YouthTag tone="danger">ด่วน · {urgent}</YouthTag>}
          <YouthTag><IconPin size={11} strokeWidth={2.2} /> {location} · {distance}</YouthTag>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.62)', marginTop: 3 }}>{subtitle}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(245,166,35,0.18)', color: '#FFD27A',
            padding: '5px 12px', borderRadius: 999, fontWeight: 700, fontSize: 13,
          }}>
            <IconSparkles size={14} fill="#FFD27A" />
            +{reward} แต้มปัญญา
          </span>
          <button onClick={onAccept} style={{
            background: 'linear-gradient(135deg, #26A69A, #00796B)',
            color: '#fff', border: 0, cursor: 'pointer',
            fontFamily: "'Prompt', sans-serif", fontWeight: 600, fontSize: 13,
            padding: '8px 16px', borderRadius: 999,
          }}>รับงาน</button>
        </div>
      </div>
    </div>
  )
}

// ─── Stat tile ────────────────────────────────────────────────────────────────

export function StatTile({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 16,
      padding: '14px 12px',
      display: 'flex', flexDirection: 'column', gap: 4,
      color: '#fff',
      fontFamily: "'Prompt', sans-serif",
    }}>
      <div style={{ color: '#80CBC4', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {icon}
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.60)' }}>{label}</div>
    </div>
  )
}
