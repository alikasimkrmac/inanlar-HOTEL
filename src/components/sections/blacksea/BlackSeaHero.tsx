'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const lines = ["KARADENİZ'İ", 'KEŞFEDİN']

const stats = [
  { value: '4+', label: 'Tur Güzergahı' },
  { value: '50+', label: 'Yıllık Tecrübe' },
  { value: 'EN | AR', label: 'Dil Desteği' },
]

export default function BlackSeaHero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
          alt="Karadeniz Doğası"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/80 via-bg-primary/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary to-transparent" />

      {/* Content — left */}
      <div className="absolute bottom-20 left-6 lg:left-16 max-w-2xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <SectionLabel>Doğa &amp; Keşif</SectionLabel>
        </motion.div>

        <h1 className="font-cormorant text-display-xl text-text-primary mt-2">
          {lines.map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.2, duration: 0.7, ease: EASE }}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
        >
          <GoldDivider className="w-32 my-6" />
        </motion.div>

        <motion.p
          className="font-inter text-sm text-text-muted leading-relaxed max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          Uzungöl&apos;den Sümela&apos;ya, Ayder&apos;den şehir turlarına
          profesyonel rehberlerimiz eşliğinde Karadeniz&apos;in eşsiz
          güzelliklerini keşfedin.
        </motion.p>

        <motion.div
          className="flex gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <Button
            variant="gold"
            href="#tur-programlari"
          >
            TUR PROGRAMLARI
          </Button>
          <Button
            variant="outline"
            href="https://api.whatsapp.com/send?phone=905307229545"
          >
            BİLGİ AL
          </Button>
        </motion.div>
      </div>

      {/* Stats — right */}
      <div className="absolute bottom-20 right-6 lg:right-16 hidden lg:flex flex-col gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="text-right"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 + i * 0.15, duration: 0.6 }}
          >
            <span className="block font-cormorant text-4xl text-gold">
              {stat.value}
            </span>
            <span className="block font-didact text-[10px] text-text-muted tracking-widest">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
