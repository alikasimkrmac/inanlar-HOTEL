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

export default function Services() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
        >
          <div className="flex justify-center">
            <SectionLabel>Kusursuz Hizmet ve Tecrübe</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            HİZMETLERİMİZ
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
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
                  className="glass-card p-8 group hover:border-gold/40 transition-colors duration-300 relative overflow-hidden h-full"
                >
                  <Icon
                    size={28}
                    className="text-gold mb-4 transition-transform duration-300 group-hover:scale-110"
                  />
                  <h3 className="font-cormorant text-xl text-text-primary mb-2">
                    {service.title}
                  </h3>
                  <p className="font-inter text-sm text-text-muted leading-relaxed">
                    {service.description}
                  </p>
                  {/* Gold dot on hover */}
                  <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
