'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

  const wordVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: 0.5 + i * 0.12,
        ease: EASE,
      },
    }),
  }

  const words = ['HER', 'ŞEY', 'SİZİN', 'İÇİN', 'DÜŞÜNÜLDÜ']

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
          alt="İnanlar City Hotel"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/40 via-transparent to-bg-primary" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <SectionLabel>İnanlar City Hotel</SectionLabel>
        </motion.div>

        <h1 className="font-cormorant text-display-xl text-text-primary mt-6">
          <span className="flex flex-wrap justify-center gap-x-4 lg:gap-x-6">
            {words.slice(0, 3).map((word, i) => (
              <motion.span
                key={word}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="flex flex-wrap justify-center gap-x-4 lg:gap-x-6">
            {words.slice(3).map((word, i) => (
              <motion.span
                key={word}
                custom={i + 3}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <GoldDivider className="w-32 mt-6" />
        </motion.div>

        <motion.p
          className="font-inter text-sm text-text-muted tracking-widest mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          1974&apos;den günümüze Trabzon&apos;un kalbinde
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <Button variant="gold" href="/odalar">
            Odaları Keşfet
          </Button>
          <Button variant="outline" href={SITE_CONFIG.reservationUrl}>
            Rezervasyon Yap
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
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
