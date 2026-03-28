'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import TiltCard from '@/components/ui/TiltCard'
import { MENU_ITEMS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const TABS = [
  { key: 'kahvalti', label: 'Kahvaltı' },
  { key: 'anaYemekler', label: 'Ana Yemekler' },
  { key: 'icecekler', label: 'İçecekler' },
  { key: 'tatlilar', label: 'Tatlılar' },
] as const

type TabKey = (typeof TABS)[number]['key']

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

export default function DobosMenu() {
  const [activeTab, setActiveTab] = useState<TabKey>('kahvalti')
  const items = MENU_ITEMS[activeTab]

  return (
    <section className="bg-bg-secondary py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Lezzetlerimiz</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            MENÜMÜZDEN
            <br />
            SEÇKİLER
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'font-didact text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-300',
                activeTab === tab.key
                  ? 'bg-gold text-bg-primary'
                  : 'border border-gold/30 text-text-muted hover:border-gold hover:text-gold'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {items.map((item, i) => (
              <TiltCard key={item.name}>
                <motion.div
                  className="glass-card p-6 group hover:border-gold/30 transition-colors duration-300 h-full"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: EASE }}
                >
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="font-cormorant text-xl text-text-primary">{item.name}</h3>
                    {item.tag && (
                      <span className="font-didact text-[9px] tracking-widest uppercase bg-gold/10 text-gold border border-gold/30 px-2 py-1 flex-shrink-0">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div className="w-8 h-px bg-gold/40 my-3" />
                  <p className="font-inter text-xs text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                  <p className="font-didact text-[10px] text-text-muted/50 mt-4">
                    Fiyat için sorunuz
                  </p>
                </motion.div>
              </TiltCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
