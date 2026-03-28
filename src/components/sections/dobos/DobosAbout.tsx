'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { UtensilsCrossed, Music, CalendarCheck } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'

const features = [
  {
    icon: UtensilsCrossed,
    title: 'Karadeniz Mutfağı',
    desc: 'Bölgenin otantik lezzetleri modern sunum',
  },
  {
    icon: Music,
    title: 'Canlı Müzik Geceleri',
    desc: 'Seçkin sanatçılarla eşsiz akşamlar',
  },
  {
    icon: CalendarCheck,
    title: 'Özel Masa Rezervasyonu',
    desc: 'Özel günleriniz için kişiselleştirilmiş hizmet',
  },
]

export default function DobosAbout() {
  return (
    <section className="py-section px-6 lg:px-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden group">
              <Image
                src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
                alt="Dobos Lounge"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold" />
            </div>
            {/* Year badge */}
            <div className="absolute bottom-8 left-8 glass-card px-4 py-3">
              <span className="font-didact text-[9px] text-text-muted block">EST.</span>
              <span className="font-cormorant text-3xl text-gold">1974</span>
            </div>
          </motion.div>

          {/* Right - Text */}
          <motion.div
            className="lg:pl-16"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <SectionLabel>Hikayemiz</SectionLabel>
            <h2 className="font-cormorant text-display-md text-text-primary mt-2">
              DOBOS LOUNGE
              <br />
              HAKKINDA
            </h2>
            <GoldDivider className="w-24 my-6" />

            <p className="font-inter text-sm text-text-muted leading-relaxed">
              Dobos Lounge, İnanlar City Hotel&apos;in bünyesinde misafirlerimize özel olarak
              tasarlanmış şık bir restoran ve bar deneyimidir. Karadeniz mutfağının en seçkin
              tatlarını modern bir yorumla sunarak sizi eşsiz bir lezzet yolculuğuna davet
              ediyoruz.
            </p>
            <p className="font-inter text-sm text-text-muted leading-relaxed mt-4">
              Taze ve yerel malzemelerle hazırlanan her tabak, şeflerimizin yaratıcılığı ve
              tutkusuyla hayat bulur. Sabah kahvaltısından akşam yemeğine kadar gün boyu açık olan
              restoranımızda kendinizi özel hissedin.
            </p>

            {/* Features */}
            <div className="flex flex-col gap-4 mt-8">
              {features.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gold/40 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-cormorant text-lg text-text-primary">{f.title}</h3>
                      <p className="font-inter text-xs text-text-muted">{f.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <Button
              variant="outline"
              href="https://api.whatsapp.com/send?phone=905307229545"
              className="mt-8"
            >
              MASA REZERVASYONU
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
