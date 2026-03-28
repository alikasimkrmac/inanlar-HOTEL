'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'

const languages = [
  { flag: '🇬🇧', name: 'İngilizce' },
  { flag: '🇸🇦', name: 'Arapça' },
]

export default function Translation() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — Image */}
        <motion.div
          className="relative order-2 lg:order-1"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative aspect-[4/3] overflow-hidden group">
            <Image
              src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
              alt="Tercümanlık Hizmeti"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Decorative corner lines */}
          <div className="absolute -top-3 -left-3 w-16 h-16 border-l border-t border-gold/30 pointer-events-none" />
          <div className="absolute -bottom-3 -right-3 w-16 h-16 border-r border-b border-gold/30 pointer-events-none" />

          {/* Language badge */}
          <div className="absolute top-6 left-6 glass-card px-4 py-2 text-center">
            <span className="block font-cormorant text-2xl text-gold">
              EN | AR
            </span>
          </div>
        </motion.div>

        {/* Right — Text */}
        <motion.div
          className="order-1 lg:order-2 lg:pl-16"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Dil Desteği</SectionLabel>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            TERCÜMANLIK
            <br />
            HİZMETİ
          </h2>
          <GoldDivider className="w-24 my-6" />
          <p className="font-inter text-sm text-text-muted leading-relaxed">
            Uluslararası misafirlerimiz için İngilizce ve Arapça konuşan
            tercümanlarımız her an hizmetinizdedir. Dil engeli olmaksızın
            Trabzon&apos;u ve otelimizdeki tüm hizmetleri rahatça
            kullanabilirsiniz.
          </p>

          <div className="flex gap-4 mt-8">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="glass-card p-6 flex-1 text-center"
              >
                <span className="text-4xl mb-3 block">{lang.flag}</span>
                <span className="font-cormorant text-xl text-text-primary block">
                  {lang.name}
                </span>
                <span className="font-didact text-xs text-gold tracking-widest block mt-1">
                  Konuşan Personel
                </span>
              </div>
            ))}
          </div>

          <Button variant="outline" href="tel:+904628884545" className="mt-8">
            BİZİ ARAYIN
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
