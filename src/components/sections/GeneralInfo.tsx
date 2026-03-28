'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import TiltCard from '@/components/ui/TiltCard'
import { GENERAL_INFO } from '@/lib/constants'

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

export default function GeneralInfo() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Bilmeniz Gerekenler</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            GENEL BİLGİLER
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {GENERAL_INFO.map((info, i) => (
            <TiltCard key={info.number}>
              <motion.div
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="glass-card p-6 relative overflow-hidden h-full"
              >
                {/* Background number */}
                <span className="absolute right-4 bottom-2 font-cormorant text-[80px] text-gold/5 leading-none select-none">
                  {info.number}
                </span>

                <div className="relative z-10">
                  <div className="w-8 h-px bg-gold mb-4" />
                  <p className="font-cormorant text-2xl text-gold mb-1">
                    {info.value}
                  </p>
                  <p className="font-didact text-xs tracking-widest uppercase text-text-muted">
                    {info.label}
                  </p>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
