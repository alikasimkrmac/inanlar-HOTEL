'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { ANIMATION_VARIANTS } from '@/lib/animations'

const tours = ['Uzungöl', 'Sümela', 'Trabzon Turu']

export default function BlackSea() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section ref={ref} className="relative h-[70vh] overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
          alt="Karadeniz"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/90 via-bg-primary/60 to-transparent" />

      {/* Content */}
      <motion.div
        className="relative h-full flex flex-col justify-center px-6 lg:pl-16 max-w-2xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={ANIMATION_VARIANTS.stagger}
      >
        <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
          <SectionLabel>Doğa &amp; Keşif</SectionLabel>
        </motion.div>

        <motion.h2
          className="font-cormorant text-display-md text-text-primary mt-4"
          variants={ANIMATION_VARIANTS.fadeUp}
        >
          KARADENİZ&apos;İ
          <br />
          KEŞFEDİN
        </motion.h2>

        <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
          <GoldDivider className="w-24 my-6" />
        </motion.div>

        <motion.p
          className="font-inter text-sm text-text-muted leading-relaxed"
          variants={ANIMATION_VARIANTS.fadeUp}
        >
          Uzungöl&apos;den Sümela&apos;ya, Karadeniz&apos;in eşsiz güzelliklerini
          profesyonel rehberlerimiz eşliğinde keşfedin.
        </motion.p>

        <motion.div className="flex flex-wrap gap-3 mt-6" variants={ANIMATION_VARIANTS.fadeUp}>
          {tours.map((tour) => (
            <span
              key={tour}
              className="border border-gold/40 text-gold font-didact text-xs tracking-widest px-4 py-2 hover:bg-gold hover:text-bg-primary transition-all duration-300 cursor-pointer"
            >
              {tour}
            </span>
          ))}
        </motion.div>

        <motion.div className="mt-8" variants={ANIMATION_VARIANTS.fadeUp}>
          <Button variant="gold" href="/karadeniz">
            Tur Programları
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
