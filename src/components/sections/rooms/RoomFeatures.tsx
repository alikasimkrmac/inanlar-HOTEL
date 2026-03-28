'use client'

import { motion } from 'framer-motion'
import {
  Wifi,
  Snowflake,
  Tv,
  Bath,
  Wine,
  Coffee,
  Lock,
  BellRing,
  Shirt,
  Sunrise,
  CarFront,
  CookingPot,
} from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import TiltCard from '@/components/ui/TiltCard'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const features = [
  { icon: Wifi, title: 'Ücretsiz Wi-Fi', desc: 'Yüksek hızlı internet bağlantısı' },
  { icon: Snowflake, title: 'Klima', desc: 'Bireysel ısı kontrolü' },
  { icon: Tv, title: 'Smart TV', desc: 'Uydu yayın ve akıllı TV' },
  { icon: Bath, title: 'Özel Banyo', desc: 'Özel duş ve banyo alanı' },
  { icon: Wine, title: 'Minibar', desc: 'Günlük ikmal edilen minibar' },
  { icon: Coffee, title: 'Çay/Kahve', desc: 'Çay ve kahve seti' },
  { icon: Lock, title: 'Kasa', desc: 'Kişisel değerleriniz için kasa' },
  { icon: BellRing, title: 'Oda Servisi', desc: '24 saat oda servisi' },
  { icon: Shirt, title: 'Ütü', desc: 'Ütü ve ütü masası' },
  { icon: Sunrise, title: 'Manzara', desc: 'Şehir veya panoramik manzara' },
  { icon: CarFront, title: 'Otopark', desc: 'Ücretsiz vale parkı' },
  { icon: CookingPot, title: 'Kahvaltı', desc: 'Açık büfe kahvaltı dahil seçeneği' },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.06,
      duration: 0.6,
      ease: EASE,
    },
  }),
}

export default function RoomFeatures() {
  return (
    <section className="bg-bg-secondary py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Oda Hizmetleri</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            ODA HİZMETLERİ
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <TiltCard key={feature.title}>
                <motion.div
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="glass-card p-6 text-center group h-full"
                >
                  <Icon
                    size={24}
                    className="text-gold mx-auto mb-3 transition-transform duration-300 group-hover:scale-110"
                  />
                  <h3 className="font-cormorant text-lg text-text-primary mb-1">
                    {feature.title}
                  </h3>
                  <p className="font-inter text-xs text-text-muted">{feature.desc}</p>
                </motion.div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
