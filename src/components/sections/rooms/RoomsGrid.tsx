'use client'

import { useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import type { Room } from '@/types'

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
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

function RoomCard({ room, index }: { room: Room; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -6
    const rotateY = ((x - centerX) / centerX) * 6
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    card.style.transition = 'transform 0.1s ease'
  }, [])

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)'
    card.style.transition = 'transform 0.5s ease'
  }, [])

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once: true }}
      variants={cardVariants}
      layout
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card overflow-hidden group hover:border-gold/40 transition-colors duration-500 relative"
      >
        {/* Left accent */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

        {/* Image */}
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={room.images[0]}
            alt={room.name}
            fill
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content */}
        <div className="p-8">
          <span className="font-didact text-[10px] tracking-[0.25em] uppercase text-gold border border-gold/30 px-3 py-1 inline-block mb-3">
            {room.size} m²
          </span>
          <h3 className="font-cormorant text-2xl text-text-primary mb-3">
            {room.name}
          </h3>
          <p className="font-inter text-sm text-text-muted leading-relaxed mb-6">
            {room.description}
          </p>
          <div className="flex justify-between items-center">
            <Button variant="outline" size="sm" href={`/odalar/${room.slug}`}>
              DETAYLI İNCELE
            </Button>
            <ArrowRight size={18} className="text-gold" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

interface RoomsGridProps {
  rooms: Room[]
}

export default function RoomsGrid({ rooms }: RoomsGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <AnimatePresence mode="popLayout">
        {rooms.map((room, i) => (
          <RoomCard key={room.slug} room={room} index={i} />
        ))}
      </AnimatePresence>
    </div>
  )
}
