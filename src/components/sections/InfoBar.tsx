'use client'

import { motion } from 'framer-motion'
import { Clock, Coffee, Car, MessageCircle } from 'lucide-react'
import { ANIMATION_VARIANTS } from '@/lib/animations'

const infoItems = [
  { icon: Clock, label: 'Giriş / Çıkış', value: '14:00 / 12:00' },
  { icon: Coffee, label: 'Kahvaltı', value: '07:30 / 10:30' },
  { icon: Car, label: 'Otopark', value: 'Ücretsiz Vale' },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Hemen Yazın',
    href: 'https://api.whatsapp.com/send?phone=905307229545',
  },
]

export default function InfoBar() {
  return (
    <motion.section
      className="bg-bg-secondary border-y border-gold/10 py-5 px-6 lg:px-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={ANIMATION_VARIANTS.fadeIn}
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-gold/10">
        {infoItems.map((item) => {
          const Icon = item.icon
          const content = (
            <div className="flex items-center gap-3 px-4 lg:px-6 py-2 lg:justify-center">
              <Icon size={18} className="text-gold shrink-0" />
              <div>
                <p className="font-didact text-[10px] tracking-widest uppercase text-text-muted">
                  {item.label}
                </p>
                <p className="font-cormorant text-lg text-text-primary">
                  {item.value}
                </p>
              </div>
            </div>
          )

          if (item.href) {
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:bg-gold/5 transition-colors duration-300 rounded"
              >
                {content}
              </a>
            )
          }

          return <div key={item.label}>{content}</div>
        })}
      </div>
    </motion.section>
  )
}
