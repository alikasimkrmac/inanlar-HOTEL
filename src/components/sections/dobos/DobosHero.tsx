'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import GoldDivider from '@/components/ui/GoldDivider'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const lines = ['EŞSİZ LEZZETLERLE', 'KENDİNİZİ', 'ÖDÜLLENDİRİN']

export default function DobosHero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
          alt="Dobos Lounge"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-bg-primary/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        {/* Top label */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <span className="w-12 h-px bg-gold/50" />
          <span className="font-didact text-[10px] tracking-[0.4em] text-gold">
            DOBOS LOUNGE
          </span>
          <span className="w-12 h-px bg-gold/50" />
        </motion.div>

        {/* H1 */}
        <h1 className="font-cormorant text-display-xl text-text-primary mb-6">
          {lines.map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.2, duration: 0.7, ease: EASE }}
            >
              {i === 0 ? (
                <>
                  <span className="gold-shimmer">EŞSİZ</span> LEZZETLERLE
                </>
              ) : (
                line
              )}
            </motion.span>
          ))}
        </h1>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
        >
          <GoldDivider className="w-32 mx-auto my-6" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="font-inter text-sm text-text-muted tracking-widest max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          İnanlar City Hotel&apos;in özel restoranında Karadeniz&apos;in eşsiz lezzetleri
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <motion.span
          className="text-[10px] tracking-[0.3em] text-text-muted uppercase font-didact"
          style={{ writingMode: 'vertical-rl' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          Aşağı Kay
        </motion.span>
        <motion.div
          className="w-px h-12 bg-gold/30 overflow-hidden relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <motion.div
            className="w-full bg-gold absolute top-0 left-0"
            style={{ height: '50%' }}
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
