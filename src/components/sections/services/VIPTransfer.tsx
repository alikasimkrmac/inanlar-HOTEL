'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'

const transfers = [
  'Trabzon Havalimanı Transferi',
  'Şehir İçi Ulaşım',
  'Uzungöl & Tur Transferleri',
  'Özel Etkinlik Transferi',
]

export default function VIPTransfer() {
  return (
    <section className="bg-bg-secondary py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — Text */}
        <motion.div
          className="lg:pr-16"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Özel Hizmet</SectionLabel>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            VIP TRANSFER
            <br />
            HİZMETİ
          </h2>
          <GoldDivider className="w-24 my-6" />
          <p className="font-inter text-sm text-text-muted leading-relaxed">
            Havalimanı transferinden şehir turlarına kadar tüm ulaşım
            ihtiyaçlarınızda lüks araçlarımız ve deneyimli şoförlerimizle
            yanınızdayız. Konforunuz ve güvenliğiniz bizim için her şeyden önce
            gelir.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {transfers.map((t) => (
              <div key={t} className="flex items-center gap-3">
                <ArrowRight size={14} className="text-gold flex-shrink-0" />
                <span className="font-inter text-sm text-text-muted">{t}</span>
              </div>
            ))}
          </div>

          <Button
            variant="gold"
            href="https://api.whatsapp.com/send?phone=905307229545&text=VIP%20Transfer%20hizmeti%20hakkında%20bilgi%20almak%20istiyorum"
            className="mt-8"
          >
            TRANSFER REZERVASYONU
          </Button>
        </motion.div>

        {/* Right — Image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative aspect-[4/3] overflow-hidden group">
            <Image
              src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
              alt="VIP Transfer Hizmeti"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Decorative corner lines */}
          <div className="absolute -top-3 -left-3 w-16 h-16 border-l border-t border-gold/30 pointer-events-none" />
          <div className="absolute -bottom-3 -right-3 w-16 h-16 border-r border-b border-gold/30 pointer-events-none" />

          {/* VIP badge */}
          <div className="absolute top-6 right-6 glass-card px-4 py-2 text-center">
            <span className="block font-cormorant text-2xl text-gold">VIP</span>
            <span className="block font-didact text-[9px] text-text-muted tracking-widest">
              Transfer
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
