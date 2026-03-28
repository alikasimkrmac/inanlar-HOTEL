'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const images = [
  'https://www.inanlarcity.com/assets/images/room/double/01.jpg',
  'https://www.inanlarcity.com/assets/images/room/family/01.jpg',
  'https://www.inanlarcity.com/assets/images/room/roof/01.jpg',
  'https://www.inanlarcity.com/assets/images/room/familysuit/01.jpg',
  'https://www.inanlarcity.com/assets/images/room/double/02.jpg',
  'https://www.inanlarcity.com/assets/images/room/family/02.jpg',
  'https://www.inanlarcity.com/assets/images/room/roof/02.jpg',
  'https://www.inanlarcity.com/assets/images/room/familysuit/02.jpg',
]

const ITEM_WIDTH = 296 // 280 + 16 gap
const TOTAL_WIDTH = images.length * ITEM_WIDTH

export default function BlackSeaGallery() {
  const x = useMotionValue(0)
  const isPaused = useRef(false)

  useAnimationFrame(() => {
    if (isPaused.current) return
    const next = x.get() - 0.5
    x.set(next <= -TOTAL_WIDTH ? 0 : next)
  })

  return (
    <section className="py-section overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Karadeniz Manzaraları</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            DOĞANIN
            <br />
            GÜZELLİĞİ
          </h2>
        </motion.div>
      </div>

      <div
        className="relative"
        onMouseEnter={() => (isPaused.current = true)}
        onMouseLeave={() => (isPaused.current = false)}
      >
        <motion.div className="flex gap-4 px-6 lg:px-16" style={{ x }}>
          {/* Double the images for seamless loop */}
          {[...images, ...images].map((src, i) => (
            <div
              key={i}
              className="w-[280px] aspect-[3/4] shrink-0 overflow-hidden relative group"
            >
              <Image
                src={src}
                alt={`Karadeniz ${(i % images.length) + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="280px"
              />
              {/* Bottom gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-bg-primary/60 to-transparent" />
              {/* Hover plus icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 border border-gold flex items-center justify-center">
                  <Plus size={18} className="text-gold" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
