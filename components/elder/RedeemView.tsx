'use client'

import React from 'react'
import { ServiceCard } from './ElderShared'
import { IconSparkles, IconAmbulance, IconHome, IconScissors } from '@/components/shared/Icons'

export default function RedeemView() {
  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: '#FFF8F0', fontFamily: "'Prompt', sans-serif",
      paddingBottom: 120, boxSizing: 'border-box',
    }}>
      {/* header */}
      <div style={{ padding: '60px 22px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#14151B', letterSpacing: '-0.01em' }}>แลกแต้ม</div>
          <div style={{ fontSize: 18, color: '#565A6E', marginTop: 2 }}>เลือกบริการที่คุณต้องการ</div>
        </div>
        <div style={{
          background: '#FFF1D6', color: '#7A4D00',
          padding: '10px 16px', borderRadius: 999,
          fontWeight: 700, fontSize: 18,
          display: 'inline-flex', alignItems: 'center', gap: 6,
          border: '2px solid #FFD27A',
        }}>
          <IconSparkles size={18} fill="#C77E0A" /> 1,240
        </div>
      </div>

      {/* services */}
      <div style={{ padding: '12px 22px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <ServiceCard
          title="พาไปโรงพยาบาล"
          price={200}
          accent="blue"
          icon={<IconAmbulance size={64} strokeWidth={2} />}
        />
        <ServiceCard
          title="ทำความสะอาดบ้าน"
          price={150}
          accent="green"
          icon={<IconHome size={64} strokeWidth={2} />}
        />
        <ServiceCard
          title="ตัดผมที่บ้าน"
          price={100}
          accent="plum"
          icon={<IconScissors size={64} strokeWidth={2} />}
        />
      </div>
    </div>
  )
}
