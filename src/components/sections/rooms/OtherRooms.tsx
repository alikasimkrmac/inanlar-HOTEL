'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import TiltCard from '@/components/ui/TiltCard'
import { ROOMS } from '@/lib/constants'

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

interface OtherRoomsProps {
  currentSlug: string
}

export default function OtherRooms({ currentSlug }: OtherRoomsProps) {
  const otherRooms = ROOMS.filter((r) => r.slug !== currentSlug)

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
            <SectionLabel>Diğer Seçenekler</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            DİĞER ODALARIMIZ
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {otherRooms.map((room, i) => (
            <TiltCard key={room.slug}>
            <motion.div
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="glass-card overflow-hidden group hover:border-gold/40 transition-colors duration-500 h-full"
            >
              <div className="aspect-[16/9] relative overflow-hidden">
                <Image
                  src={room.images[0]}
                  alt={room.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-cormorant text-xl text-text-primary">
                    {room.name}
                  </h3>
                  <span className="font-didact text-[10px] tracking-[0.25em] uppercase text-gold border border-gold/30 px-2 py-0.5">
                    {room.size} m²
                  </span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <Button variant="outline" size="sm" href={`/odalar/${room.slug}`}>
                    İncele
                  </Button>
                  <ArrowRight size={16} className="text-gold" />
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
