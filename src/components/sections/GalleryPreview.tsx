'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Plus } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'

const galleryImages = [
  { src: 'https://www.inanlarcity.com/assets/images/room/double/01.jpg', alt: 'Double Room', className: 'col-span-2 row-span-2' },
  { src: 'https://www.inanlarcity.com/assets/images/room/family/01.jpg', alt: 'Family Room', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/roof/01.jpg', alt: 'Roof Room', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/familysuit/01.jpg', alt: 'Family Suit', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/double/02.jpg', alt: 'Double Room 2', className: '' },
  { src: 'https://www.inanlarcity.com/assets/images/room/family/02.jpg', alt: 'Family Room 2', className: 'col-span-2' },
]

export default function GalleryPreview() {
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
            <SectionLabel>Fotoğraf Galerisi</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            ANILARI YAŞATIN
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] lg:auto-rows-[220px] gap-3">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`relative overflow-hidden group cursor-pointer ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Plus size={28} className="text-gold" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" href="/galeri">
            Tüm Galeriyi Gör
          </Button>
        </div>
      </div>
    </section>
  )
}
