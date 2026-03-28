'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'

export default function RoomsHero() {
  return (
    <section className="relative h-[50vh] overflow-hidden">
      <Image
        src="https://www.inanlarcity.com/assets/images/room/double/01.jpg"
        alt="İnanlar City Hotel Odalar"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/60 to-bg-primary" />

      <div className="absolute bottom-12 left-6 lg:left-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Konfor &amp; Şıklık</SectionLabel>
          <h1 className="font-cormorant text-display-lg text-text-primary mt-2">
            ODALARIMIZ
          </h1>
          <GoldDivider className="w-32 mt-4" />
          <nav className="flex items-center gap-2 mt-4 font-didact text-xs tracking-widest text-text-muted">
            <Link href="/" className="hover:text-gold transition-colors">
              Ana Sayfa
            </Link>
            <span>/</span>
            <span className="text-gold">Odalar</span>
          </nav>
        </motion.div>
      </div>
    </section>
  )
}
