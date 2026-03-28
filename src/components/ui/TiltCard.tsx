'use client'

import { useCardTilt } from '@/hooks/useCardTilt'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  intensity?: number
}

export default function TiltCard({ children, className, intensity = 6 }: TiltCardProps) {
  const { ref, handleMouseMove, handleMouseLeave } = useCardTilt(intensity)
  return (
    <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={className}>
      {children}
    </div>
  )
}
