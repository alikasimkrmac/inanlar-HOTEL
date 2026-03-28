'use client'

import { useRef, useEffect, useState, MouseEvent } from 'react'

export function useCardTilt(intensity: number = 8) {
  const ref = useRef<HTMLDivElement>(null)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    // Mobilde devre dışı bırak
    const mq = window.matchMedia('(hover: none)')
    setIsTouch(mq.matches)
    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouch || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -intensity
    const rotateY = ((x - centerX) / centerX) * intensity

    ref.current.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
    ref.current.style.transition = 'transform 0.1s ease'
  }

  const handleMouseLeave = () => {
    if (isTouch || !ref.current) return
    ref.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
    ref.current.style.transition = 'transform 0.5s ease'
  }

  return { ref, handleMouseMove, handleMouseLeave }
}
