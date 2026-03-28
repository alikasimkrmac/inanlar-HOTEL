'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

export default function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#0A0A0F' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Image
              src="https://www.inanlarcity.com/assets/images/logo.png"
              alt="İnanlar City Hotel"
              width={180}
              height={80}
              className="object-contain"
            />
          </motion.div>

          {/* Gold line animation */}
          <motion.div
            className="mt-8 h-px bg-gold"
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ backgroundColor: '#C9A84C' }}
          />

          {/* Year */}
          <motion.p
            className="mt-4 text-xs tracking-[0.3em] uppercase"
            style={{ color: '#8A8070', fontFamily: 'Didact Gothic, sans-serif' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Est. 1974
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
