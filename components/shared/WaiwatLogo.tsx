'use client'

import Image from 'next/image'

interface WaiwatLogoProps {
  size?: number
  subtle?: boolean
}

export default function WaiwatLogo({ size = 40, subtle = false }: WaiwatLogoProps) {
  const r = size * 0.22
  return (
    <div style={{
      width: size, height: size, borderRadius: r,
      overflow: 'hidden',
      flexShrink: 0,
      background: '#FFF8F0',
      border: subtle ? '1px solid rgba(20,24,50,0.10)' : `${Math.max(1, size * 0.04)}px solid #1A237E`,
      boxShadow: subtle ? 'none' : '0 4px 12px rgba(20,24,50,0.10)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Image
        src="/waiwat-logo.png"
        alt="วัยวัฒน์"
        width={size}
        height={size}
        style={{ objectFit: 'cover', display: 'block' }}
      />
    </div>
  )
}
