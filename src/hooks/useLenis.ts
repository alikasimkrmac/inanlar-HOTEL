'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

const lenisInstance: Lenis | null = null

export function useLenis(callback?: (lenis: Lenis) => void) {
  useEffect(() => {
    if (callback && lenisInstance) {
      callback(lenisInstance)
    }
  }, [callback])

  return lenisInstance
}
