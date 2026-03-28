'use client'

import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { ROOMS } from '@/lib/constants'
import { ANIMATION_VARIANTS } from '@/lib/animations'

function RoomCard({ room }: { room: (typeof ROOMS)[0] }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: x * 8, y: -y * 8 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
  }, [])

  return (
    <div
      className="w-[320px] sm:w-[380px] shrink-0 relative overflow-hidden group cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-110"
          sizes="380px"
        />
        {/* Warm tint on hover */}
        <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content overlay */}
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-bg-primary via-bg-primary/80 to-transparent">
          {/* Gold accent line */}
          <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-gold" />

          <h3 className="font-cormorant text-2xl text-text-primary pl-4">
            {room.name}
          </h3>
          <p className="font-didact text-xs text-gold tracking-widest mt-1 pl-4">
            {room.size} m²
          </p>
          <Link
            href={`/odalar/${room.slug}`}
            className="inline-block mt-3 pl-4 font-didact text-xs tracking-widest uppercase text-text-muted hover:text-gold transition-colors"
          >
            İncele →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function RoomsSlider() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return
    const amount = dir === 'left' ? -400 : 400
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <section className="py-section">
      <motion.div
        className="px-6 lg:px-16 max-w-[1400px] mx-auto flex items-end justify-between mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={ANIMATION_VARIANTS.fadeUp}
      >
        <div>
          <SectionLabel>Konfor &amp; Şıklık</SectionLabel>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            KONFORU HİSSEDİN
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-bg-primary transition-all duration-300"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-bg-primary transition-all duration-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 px-6 lg:px-16 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {ROOMS.map((room, i) => (
          <motion.div
            key={room.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.12,
              duration: 0.7,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <RoomCard room={room} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
