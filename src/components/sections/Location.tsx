'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'
import { ANIMATION_VARIANTS } from '@/lib/animations'

const contactItems = [
  { icon: MapPin, text: SITE_CONFIG.address },
  { icon: Phone, text: SITE_CONFIG.phone },
  { icon: Mail, text: SITE_CONFIG.email },
]

export default function Location() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left - Map */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden border border-gold/20"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.0!2d39.7778!3d40.9977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDU5JzUxLjciTiAzOcKwNDYnNDAuMSJF!5e0!3m2!1str!2str!4v1"
            width="100%"
            height="450"
            style={{ border: 0, filter: 'grayscale(100%) brightness(0.7)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="İnanlar City Hotel Konum"
          />
        </motion.div>

        {/* Right - Info */}
        <motion.div
          className="flex flex-col justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={ANIMATION_VARIANTS.stagger}
        >
          <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
            <SectionLabel>Bizi Ziyaret Edin</SectionLabel>
          </motion.div>

          <motion.h2
            className="font-cormorant text-display-md text-text-primary mt-4"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            KONUMUMUZ
          </motion.h2>

          <motion.div variants={ANIMATION_VARIANTS.fadeUp}>
            <GoldDivider className="w-24 my-6" />
          </motion.div>

          <motion.div className="space-y-4" variants={ANIMATION_VARIANTS.fadeUp}>
            {contactItems.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.text} className="flex gap-3 items-start">
                  <Icon size={18} className="text-gold shrink-0 mt-0.5" />
                  <span className="font-inter text-sm text-text-muted">
                    {item.text}
                  </span>
                </div>
              )
            })}
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-8"
            variants={ANIMATION_VARIANTS.fadeUp}
          >
            <Button variant="gold" href={SITE_CONFIG.mapsUrl}>
              Yol Tarifi Al
            </Button>
            <Button variant="outline" href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}>
              Hemen Ara
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
