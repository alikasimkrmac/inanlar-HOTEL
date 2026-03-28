'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export default function RoomsCTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-bg-secondary">
      {/* Decorative corner lines */}
      <div className="absolute top-12 left-12 w-24 h-24 border-l border-t border-gold/10" />
      <div className="absolute bottom-12 right-12 w-24 h-24 border-r border-b border-gold/10" />

      <motion.div
        className="relative z-10 max-w-[800px] mx-auto text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionLabel>Hemen Ayırtın</SectionLabel>
        <h2 className="font-cormorant text-display-md text-text-primary mt-2">
          HAYALİNİZDEKİ ODAYI AYIRTIN
        </h2>
        <GoldDivider className="w-32 my-6 mx-auto" />
        <p className="font-inter text-sm text-text-muted leading-relaxed">
          En iyi fiyat garantisi ile konaklamanızı şimdi rezerve edin.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button variant="gold" href={SITE_CONFIG.reservationUrl}>
            REZERVASYON YAP
          </Button>
          <Button variant="outline" href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}>
            {SITE_CONFIG.phone}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
