'use client'

import { motion } from 'framer-motion'
import { Compass, Bus, Globe } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const features = [
  {
    number: '01',
    icon: Compass,
    title: 'Profesyonel Rehber',
    desc: 'Bölgeyi iyi bilen, deneyimli ve lisanslı rehberlerimizle güvenli bir tur deneyimi.',
  },
  {
    number: '02',
    icon: Bus,
    title: 'Konforlu Araçlar',
    desc: 'Modern ve bakımlı araçlarımızla tüm tur güzergahlarında konforlu seyahat.',
  },
  {
    number: '03',
    icon: Globe,
    title: 'Dil Desteği',
    desc: 'İngilizce ve Arapça konuşan rehberlerimizle dil engeli olmadan keşfet.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: EASE,
    },
  }),
}

export default function WhyUs() {
  return (
    <section className="bg-bg-secondary py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Güvenilir Tur Hizmeti</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            NEDEN BİZİMLE
            <br />
            KEŞFEDELİM?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="text-center group"
              >
                {/* Big number */}
                <span className="font-cormorant text-[80px] text-gold/10 leading-none block">
                  {f.number}
                </span>

                {/* Icon box */}
                <div className="w-16 h-16 border border-gold/30 mx-auto mb-6 flex items-center justify-center group-hover:border-gold/70 group-hover:bg-gold/5 transition-all duration-300">
                  <Icon size={24} className="text-gold" />
                </div>

                <h3 className="font-cormorant text-2xl text-text-primary mb-3">
                  {f.title}
                </h3>
                <p className="font-inter text-sm text-text-muted leading-relaxed max-w-xs mx-auto">
                  {f.desc}
                </p>
                <GoldDivider className="w-12 mx-auto mt-6" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
