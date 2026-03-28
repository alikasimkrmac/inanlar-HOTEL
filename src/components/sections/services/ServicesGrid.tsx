'use client'

import { motion } from 'framer-motion'
import {
  Clock,
  Sparkles,
  Wifi,
  Shield,
  UtensilsCrossed,
  Car,
  Languages,
  Map,
} from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import TiltCard from '@/components/ui/TiltCard'
import { SERVICES } from '@/lib/constants'

const iconMap: Record<string, React.ElementType> = {
  clock: Clock,
  sparkles: Sparkles,
  wifi: Wifi,
  shield: Shield,
  utensils: UtensilsCrossed,
  car: Car,
  languages: Languages,
  map: Map,
}

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: EASE,
    },
  }),
}

export default function ServicesGrid() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Neler Sunuyoruz</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            SİZİN İÇİN
            <br />
            HER ŞEY DÜŞÜNÜLDÜ
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Clock
            return (
              <TiltCard key={service.title}>
                <motion.div
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="glass-card p-8 group relative overflow-hidden hover:border-gold/50 transition-all duration-500 h-full"
                >
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    {/* Icon box */}
                    <div className="w-14 h-14 border border-gold/30 flex items-center justify-center mb-6 group-hover:border-gold/70 group-hover:bg-gold/5 transition-colors duration-300">
                      <Icon
                        size={22}
                        className="text-gold transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <h3 className="font-cormorant text-xl text-text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="font-inter text-sm text-text-muted leading-relaxed">
                      {service.description}
                    </p>

                    {/* Bottom detail */}
                    <div className="flex items-center gap-2 mt-6">
                      <span className="w-1 h-1 bg-gold rounded-full" />
                      <span className="font-didact text-[10px] tracking-wider text-text-muted/60">
                        Detaylı bilgi için iletişime geçin
                      </span>
                    </div>
                  </div>

                  {/* Bottom gold line */}
                  <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-px bg-gradient-to-r from-gold/60 to-transparent transition-all duration-700" />
                </motion.div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
