'use client'

import { IconGift, IconHome, IconWallet } from '@/components/shared/Icons'

type Tab = 'redeem' | 'home' | 'bank'

const tabs = [
  { id: 'redeem' as Tab, label: 'แลกแต้ม',     Icon: IconGift },
  { id: 'home'   as Tab, label: 'หน้าหลัก',    Icon: IconHome },
  { id: 'bank'   as Tab, label: 'ธนาคารปัญญา', Icon: IconWallet },
]

interface ElderTabBarProps {
  tab: Tab
  setTab: (t: Tab) => void
}

export default function ElderTabBar({ tab, setTab }: ElderTabBarProps) {
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 50,
      background: '#FFFDF7',
      borderTop: '1px solid rgba(20,24,50,0.06)',
      padding: '14px 12px 28px',
      display: 'flex', gap: 8,
      boxShadow: '0 -6px 20px rgba(20,24,50,0.06)',
      fontFamily: "'Prompt', sans-serif",
    }}>
      {tabs.map(({ id, label, Icon }) => {
        const active = tab === id
        return (
          <button key={id} onClick={() => setTab(id)} style={{
            flex: 1,
            background: active ? 'linear-gradient(135deg,#FFF1D6,#FFD27A)' : 'transparent',
            color: active ? '#7A4D00' : '#565A6E',
            border: 0, cursor: 'pointer', borderRadius: 20,
            padding: '12px 4px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            fontSize: 15, fontWeight: 600,
            minHeight: 72,
            transition: 'all 220ms cubic-bezier(0.25,1,0.5,1)',
          }}>
            <Icon size={32} strokeWidth={2.5} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
