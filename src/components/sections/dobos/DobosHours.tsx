'use client'

import { motion } from 'framer-motion'
import { Coffee, UtensilsCrossed, Moon } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import TiltCard from '@/components/ui/TiltCard'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const hours = [
  {
    icon: Coffee,
    title: 'Kahvaltı',
    time: '07:30 — 10:30',
    desc: 'Açık büfe ile güne muhteşem bir başlangıç',
  },
  {
    icon: UtensilsCrossed,
    title: 'Öğle Servisi',
    time: '12:00 — 15:00',
    desc: 'Öğle yemeği için özel tabak seçenekleri',
  },
  {
    icon: Moon,
    title: 'Akşam Servisi',
    time: '18:00 — 22:00',
    desc: 'Romantik akşam yemekleri ve canlı müzik',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: EASE,
    },
  }),
}

export default function DobosHours() {
  return (
    <section className="bg-bg-secondary py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Hizmet Saatlerimiz</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            ÇALIŞMA SAATLERİ
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {hours.map((h, i) => {
            const Icon = h.icon
            return (
              <TiltCard key={h.title}>
                <motion.div
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="glass-card p-8 text-center group hover:border-gold/40 transition-colors duration-500 h-full"
                >
                  <Icon
                    size={32}
                    className="text-gold mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                  />
                  <h3 className="font-cormorant text-2xl text-text-primary mb-2">
                    {h.title}
                  </h3>
                  <p className="font-didact text-sm tracking-widest text-gold">{h.time}</p>
                  <GoldDivider className="w-16 mx-auto my-4" />
                  <p className="font-inter text-xs text-text-muted">{h.desc}</p>
                </motion.div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
