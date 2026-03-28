'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

const images = [
  { src: 'https://www.inanlarcity.com/assets/images/room/double/01.jpg', className: 'row-span-2' },
  { src: 'https://www.inanlarcity.com/assets/images/room/family/01.jpg', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/roof/01.jpg', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/familysuit/01.jpg', className: 'col-span-2' },
  { src: 'https://www.inanlarcity.com/assets/images/room/double/02.jpg', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/family/02.jpg', className: '' },
]

export default function DobosGallery() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Atmosfer</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            AMBİYANSI
            <br />
            HİSSEDİN
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[250px] gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden cursor-pointer group ${img.className}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
            >
              <Image
                src={img.src}
                alt={`Dobos Lounge ${i + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gold/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 border border-gold flex items-center justify-center">
                  <Plus size={18} className="text-gold" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
