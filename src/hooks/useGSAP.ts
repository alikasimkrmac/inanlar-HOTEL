'use client'

import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGSAP(callback: (gsapInstance: typeof gsap) => void) {
  const ref = useRef<HTMLDivElement>(null)
  const stableCallback = useCallback(callback, [callback])

  useEffect(() => {
    const ctx = gsap.context(() => {
      stableCallback(gsap)
    }, ref)

    return () => ctx.revert()
  }, [stableCallback])

  return ref
}
