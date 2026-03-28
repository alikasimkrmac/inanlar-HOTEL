'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export default function DobosCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Radial gradient decorations */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at left, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at right, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />

      <motion.div
        className="relative z-10 max-w-[800px] mx-auto text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionLabel>Rezervasyon</SectionLabel>
        <h2 className="font-cormorant text-display-md text-text-primary mt-2">
          MASANIZI AYIRTIN
        </h2>
        <GoldDivider className="w-32 mx-auto my-6" />
        <p className="font-inter text-sm text-text-muted max-w-md mx-auto">
          Özel günleriniz veya her gün için masanızı önceden ayırın, biz sizin için hazır olalım.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap mt-8">
          <Button
            variant="gold"
            href="https://api.whatsapp.com/send?phone=905307229545&text=Dobos%20Lounge%20masa%20rezervasyonu%20yapmak%20istiyorum"
          >
            WHATSAPP İLE REZERVASYON
          </Button>
          <Button variant="outline" href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}>
            {SITE_CONFIG.phone}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
