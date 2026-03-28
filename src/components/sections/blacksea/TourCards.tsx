'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Clock } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import TiltCard from '@/components/ui/TiltCard'
import { TOURS } from '@/lib/constants'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: EASE,
    },
  }),
}

export default function TourCards() {
  return (
    <section id="tur-programlari" className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Tur Programları</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            GÜZERGAHLARIMIZ
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {TOURS.map((tour, i) => (
            <TiltCard key={tour.slug}>
            <motion.div
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="glass-card overflow-hidden group hover:border-gold/40 transition-colors duration-500 h-full"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Warm tint */}
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Duration badge */}
                <div className="absolute top-4 right-4 glass-card px-3 py-1.5 flex items-center gap-1.5">
                  <Clock size={12} className="text-gold" />
                  <span className="font-didact text-[10px] tracking-widest text-text-muted">
                    {tour.duration}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-cormorant text-2xl text-text-primary mb-2">
                  {tour.name}
                </h3>
                <p className="font-inter text-sm text-text-muted leading-relaxed mb-4">
                  {tour.description}
                </p>

                {/* Highlights */}
                <div className="flex gap-2 flex-wrap mb-6">
                  {tour.highlights.map((h) => (
                    <span
                      key={h}
                      className="border border-gold/20 text-gold/70 font-didact text-[9px] tracking-widest uppercase px-3 py-1"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {/* Bottom */}
                <div className="flex justify-between items-center">
                  <div className="w-0 group-hover:w-8 h-px bg-gold transition-all duration-500" />
                  <Button
                    variant="ghost"
                    href={`https://api.whatsapp.com/send?phone=905307229545&text=${encodeURIComponent(
                      `${tour.name} turu hakkında bilgi almak istiyorum`
                    )}`}
                  >
                    BİLGİ AL →
                  </Button>
                </div>
              </div>
            </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
