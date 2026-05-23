'use client'

import React from 'react'
import { ElderCard, TimelineRow } from './ElderShared'
import { IconMic, IconUsers, IconBook, IconSparkles } from '@/components/shared/Icons'

function SummaryStat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <div style={{ fontSize: 32, fontWeight: 700, color, letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontSize: 15, color: '#565A6E' }}>{label}</div>
    </div>
  )
}

export default function WisdomBankView() {
  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: '#FFF8F0', fontFamily: "'Prompt', sans-serif",
      paddingBottom: 120, boxSizing: 'border-box',
    }}>
      {/* header */}
      <div style={{ padding: '60px 22px 14px' }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: '#14151B', letterSpacing: '-0.01em' }}>ธนาคารปัญญา</div>
        <div style={{ fontSize: 18, color: '#565A6E', marginTop: 2 }}>เรื่องราวทั้งหมดที่คุณแบ่งปัน</div>
      </div>

      {/* impact summary */}
      <div style={{ padding: '0 22px' }}>
        <ElderCard style={{ padding: '22px 22px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            <SummaryStat value="24" label="เรื่องราว" color="#F5A623" />
            <div style={{ width: 1, background: 'rgba(20,24,50,0.08)' }} />
            <SummaryStat value="1.2K" label="คนรับฟัง" color="#2E7D5B" />
          </div>
          <div style={{ borderTop: '1px dashed rgba(20,24,50,0.08)', margin: '16px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 16, color: '#565A6E' }}>สะสมทั้งหมด</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#C77E0A', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 6 }}>
                <IconSparkles size={26} fill="#C77E0A" /> 2,840 แต้ม
              </div>
            </div>
          </div>
        </ElderCard>
      </div>

      {/* timeline — this month */}
      <div style={{ padding: '24px 22px 0' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#565A6E', textTransform: 'uppercase', letterSpacing: 0.06, marginBottom: 10 }}>
          เดือนนี้ — มีนาคม 2568
        </div>
        <ElderCard style={{ padding: '10px 20px' }}>
          <TimelineRow icon={<IconMic size={22} strokeWidth={2.5} />} accent="#F5A623"
            title={'น้องอาสามาบันทึก "วันสงกรานต์ 2515"'} time="เมื่อวานนี้ · 14:30" points={50} />
          <div style={{ borderTop: '1px dashed rgba(20,24,50,0.08)' }} />
          <TimelineRow icon={<IconUsers size={22} strokeWidth={2.5} />} accent="#2E7D5B"
            title="Human Library ที่วัดราชบพิธ" time="3 วันก่อน" points={120} />
          <div style={{ borderTop: '1px dashed rgba(20,24,50,0.08)' }} />
          <TimelineRow icon={<IconMic size={22} strokeWidth={2.5} />} accent="#F5A623"
            title={'น้องอาสามาบันทึก "ตำรับข้าวยำสมัยปู่"'} time="5 วันก่อน" points={50} />
          <div style={{ borderTop: '1px dashed rgba(20,24,50,0.08)' }} />
          <TimelineRow icon={<IconBook size={22} strokeWidth={2.5} />} accent="#0288D1"
            title="คนรุ่นใหม่ 38 คนฟังเรื่องของคุณ" time="สัปดาห์นี้" points={76} last />
        </ElderCard>
      </div>

      {/* prev month */}
      <div style={{ padding: '20px 22px 0' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#565A6E', textTransform: 'uppercase', letterSpacing: 0.06, marginBottom: 10 }}>
          กุมภาพันธ์ 2568
        </div>
        <ElderCard style={{ padding: '10px 20px' }}>
          <TimelineRow icon={<IconMic size={22} strokeWidth={2.5} />} accent="#F5A623"
            title={'น้องอาสามาบันทึก "ลอยกระทงที่ปทุมธานี"'} time="28 ก.พ." points={50} />
          <div style={{ borderTop: '1px dashed rgba(20,24,50,0.08)' }} />
          <TimelineRow icon={<IconUsers size={22} strokeWidth={2.5} />} accent="#2E7D5B"
            title="งานชุมชนคลองโอ่งอ่าง" time="14 ก.พ." points={150} last />
        </ElderCard>
      </div>
    </div>
  )
}
