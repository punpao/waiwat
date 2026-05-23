'use client'

import React, { useState } from 'react'
import IOSDevice from '@/components/shared/IOSFrame'
import HomeView from './HomeView'
import WisdomBankView from './WisdomBankView'
import RedeemView from './RedeemView'
import ElderTabBar from './ElderTabBar'

type Tab = 'redeem' | 'home' | 'bank'

export default function ElderApp() {
  const [tab, setTab] = useState<Tab>('home')

  return (
    <IOSDevice width={390} height={812} dark={false}>
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#FFF8F0', overflow: 'hidden' }}>
        {tab === 'home'   && <HomeView onScheduleVisit={() => {}} onMyStories={() => setTab('bank')} />}
        {tab === 'bank'   && <WisdomBankView />}
        {tab === 'redeem' && <RedeemView />}
        <ElderTabBar tab={tab} setTab={setTab} />
      </div>
    </IOSDevice>
  )
}
