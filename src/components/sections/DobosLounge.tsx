'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { ANIMATION_VARIANTS } from '@/lib/animations'

const features = [
  'Karadeniz Mutfağı',
  'Canlı Müzik Geceleri',
  'Özel Masa Rezervasyonu',
]

export default function DobosLounge() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section ref={ref} className="bg-bg-secondary py-section">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left - Text */}
        <motion.div
          className="px-6 lg:pl-16 lg:pr-8 flex flex-col justify-center py-12 lg:py-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.stagger}
        >
          <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
            <SectionLabel>Restoran &amp; Bar</SectionLabel>
          </motion.div>

          <motion.h2
            className="font-cormorant text-display-md text-text-primary mt-4"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            <span className="gold-shimmer">EŞSİZ</span> LEZZETLERLE
            <br />
            KENDİNİZİ
            <br />
            ÖDÜLLENDİRİN
          </motion.h2>

          <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
            <GoldDivider className="w-24 my-6" />
          </motion.div>

          <motion.p
            className="font-inter text-sm text-text-muted leading-relaxed"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            Dobos Lounge, İnanlar City Hotel&apos;in özel restoranı olarak
            misafirlerimize eşsiz lezzetler sunmaktadır. Karadeniz mutfağının
            en seçkin tatlarını modern bir yorumla keşfedin.
          </motion.p>

          <motion.div className="mt-6 space-y-3" variants={ANIMATION_VARIANTS.fadeUp}>
            {features.map((feature) => (
              <p key={feature} className="font-inter text-sm text-text-muted flex items-center gap-3">
                <span className="text-gold">✦</span>
                {feature}
              </p>
            ))}
          </motion.div>

          <motion.div className="mt-8" variants={ANIMATION_VARIANTS.fadeUp}>
            <Button variant="gold" href="/dobos-lounge">
              Restoranı Keşfet
            </Button>
          </motion.div>
        </motion.div>

        {/* Right - Image */}
        <div className="relative min-h-[500px] overflow-hidden">
          <motion.div className="absolute inset-0" style={{ y: imageY }}>
            <Image
              src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
              alt="Dobos Lounge"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
          {/* Vertical text */}
          <div
            className="absolute top-8 right-6 font-didact text-[10px] tracking-[0.4em] text-gold/40 z-10"
            style={{ writingMode: 'vertical-rl' }}
          >
            DOBOS LOUNGE
          </div>
        </div>
      </div>
    </section>
  )
}
