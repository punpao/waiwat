'use client'

import React, { useState, useEffect } from 'react'
import IOSDevice from '@/components/shared/IOSFrame'
import MapView from './MapView'
import ARScanView from './ARScanView'
import JobsView from './JobsView'
import UploadView from './UploadView'
import YouthTabBar from './YouthTabBar'

type Tab = 'map' | 'ar' | 'jobs'

export default function YouthApp() {
  const [tab, setTab] = useState<Tab>('map')
  const [arRevealed, setArRevealed] = useState(false)
  const [showUpload, setShowUpload] = useState(false)

  useEffect(() => { if (tab !== 'ar') setArRevealed(false) }, [tab])

  return (
    <IOSDevice width={390} height={812} dark={true}>
      <div style={{ position: 'relative', width: '100%', height: '100%', background: '#20305E', overflow: 'hidden' }}>
        {tab === 'map'  && <MapView onOpenSpot={() => { setTab('ar'); setTimeout(() => setArRevealed(true), 300) }} onUpload={() => setShowUpload(true)} />}
        {tab === 'ar'   && <ARScanView revealed={arRevealed} onTrigger={() => setArRevealed(true)} onDismiss={() => setArRevealed(false)} />}
        {tab === 'jobs' && <JobsView />}
        <YouthTabBar tab={tab} setTab={setTab} />
        {showUpload && <UploadView onClose={() => setShowUpload(false)} />}
      </div>
    </IOSDevice>
  )
}
