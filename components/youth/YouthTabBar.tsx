'use client'

import { IconMap, IconScan, IconHandHeart } from '@/components/shared/Icons'

type Tab = 'map' | 'ar' | 'jobs'

const tabs = [
  { id: 'map' as Tab,  label: 'สำรวจ',   Icon: IconMap },
  { id: 'ar'  as Tab,  label: 'AR Scan', Icon: IconScan },
  { id: 'jobs' as Tab, label: 'งานอาสา', Icon: IconHandHeart },
]

interface YouthTabBarProps {
  tab: Tab
  setTab: (t: Tab) => void
}

export default function YouthTabBar({ tab, setTab }: YouthTabBarProps) {
  return (
    <div style={{
      position: 'absolute', bottom: 14, left: 14, right: 14, zIndex: 50,
      height: 70,
      background: 'rgba(10,15,30,0.78)',
      backdropFilter: 'blur(24px) saturate(160%)',
      WebkitBackdropFilter: 'blur(24px) saturate(160%)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 24, padding: '8px 10px',
      display: 'flex', gap: 6,
      boxShadow: '0 12px 36px rgba(0,0,0,0.45)',
      fontFamily: "'Prompt', sans-serif",
    }}>
      {tabs.map(({ id, label, Icon }) => {
        const active = tab === id
        return (
          <button key={id} onClick={() => setTab(id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 4,
            background: active ? 'rgba(38,166,154,0.18)' : 'transparent',
            boxShadow: active ? 'inset 0 0 0 1px rgba(38,166,154,0.30)' : 'none',
            color: active ? '#80CBC4' : 'rgba(255,255,255,0.55)',
            border: 0, cursor: 'pointer', borderRadius: 16,
            fontSize: 11, fontWeight: 600,
            transition: 'all 220ms cubic-bezier(0.25,1,0.5,1)',
          }}>
            <Icon size={22} strokeWidth={active ? 2.25 : 2} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
