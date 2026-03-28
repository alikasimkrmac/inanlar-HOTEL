'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { ANIMATION_VARIANTS } from '@/lib/animations'

const stats = [
  { number: '50+', label: 'Yıllık Tecrübe' },
  { number: '4', label: 'Oda Tipi' },
]

export default function AboutSnippet() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left - Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.stagger}
        >
          <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
            <SectionLabel>1974&apos;den Günümüze</SectionLabel>
          </motion.div>

          <motion.h2
            className="font-cormorant text-display-md text-text-primary mt-4"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            TRABZON&apos;DAKİ
            <br />
            ADRESİNİZ
          </motion.h2>

          <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
            <GoldDivider className="w-24 my-6" />
          </motion.div>

          <motion.p
            className="font-inter text-sm text-text-muted leading-relaxed"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            1974&apos;den günümüze sektörde hizmet veren müessesemiz,
            Uzungöl başta olmak üzere yeni konseptiyle şehir oteli olarak
            hizmet vermektedir.
          </motion.p>

          <motion.div
            className="flex gap-12 mt-8"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="font-cormorant text-4xl text-gold">
                  {stat.number}
                </span>
                <p className="font-didact text-xs tracking-widest uppercase text-text-muted mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={ANIMATION_VARIANTS.fadeUp} className="mt-8">
            <Button variant="outline" href="/hakkimizda">
              Daha Fazla
            </Button>
          </motion.div>
        </motion.div>

        {/* Right - Image */}
        <motion.div
          className="relative aspect-[4/5] overflow-hidden group"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.scaleIn}
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold z-10" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold z-10" />

          <Image
            src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
            alt="İnanlar City Hotel"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
      </div>
    </section>
  )
}
