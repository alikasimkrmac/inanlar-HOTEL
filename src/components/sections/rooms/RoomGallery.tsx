'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import type { Room } from '@/types'

interface RoomGalleryProps {
  room: Room
}

export default function RoomGallery({ room }: RoomGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const openLightbox = useCallback((index: number) => {
    setActiveIndex(index)
    setLightboxOpen(true)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % room.images.length)
  }, [room.images.length])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + room.images.length) % room.images.length)
  }, [room.images.length])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen, closeLightbox, goNext, goPrev])

  const smallImages = room.images.slice(1, 3)
  const extraCount = room.images.length - 3

  return (
    <>
      <section className="pt-[96px] px-6 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Main image */}
            <div
              className="lg:col-span-3 aspect-[4/3] relative overflow-hidden cursor-pointer group"
              onClick={() => openLightbox(0)}
            >
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                className="object-cover transition-all duration-500 group-hover:brightness-110"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-bg-primary/60 backdrop-blur-sm flex items-center justify-center">
                  <Search size={20} className="text-gold" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 glass-card px-4 py-2">
                <span className="font-cormorant text-lg text-text-primary">{room.name}</span>
              </div>
            </div>

            {/* Side images */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col gap-4">
              {smallImages.map((img, i) => (
                <div
                  key={i}
                  className="flex-1 aspect-[4/3] relative overflow-hidden cursor-pointer group"
                  onClick={() => openLightbox(i + 1)}
                >
                  <Image
                    src={img}
                    alt={`${room.name} ${i + 2}`}
                    fill
                    className="object-cover transition-all duration-500 group-hover:brightness-110"
                    sizes="(max-width: 1024px) 50vw, 20vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-bg-primary/60 backdrop-blur-sm flex items-center justify-center">
                      <Search size={16} className="text-gold" />
                    </div>
                  </div>
                  {/* Extra count overlay on last image */}
                  {i === 1 && extraCount > 0 && (
                    <div className="absolute inset-0 bg-bg-primary/60 flex items-center justify-center">
                      <span className="font-cormorant text-2xl text-text-primary">
                        +{extraCount} daha fazla
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 bg-bg-primary/95 z-[9999] backdrop-blur-sm flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              aria-label="Galeriyi kapat"
              className="absolute top-6 right-6 text-text-muted hover:text-gold transition-colors z-10"
            >
              <X size={28} />
            </button>

            {/* Navigation */}
            <button
              onClick={goPrev}
              aria-label="Önceki görsel"
              className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold transition-colors"
            >
              <ChevronLeft size={36} />
            </button>
            <button
              onClick={goNext}
              aria-label="Sonraki görsel"
              className="absolute right-6 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold transition-colors"
            >
              <ChevronRight size={36} />
            </button>

            {/* Active image */}
            <motion.div
              key={activeIndex}
              className="relative max-w-4xl w-full aspect-[4/3] mx-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={room.images[activeIndex]}
                alt={`${room.name} ${activeIndex + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>

            {/* Thumbnails */}
            <div className="flex gap-2 mt-6 overflow-x-auto px-6 max-w-full">
              {room.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`relative w-16 h-12 flex-shrink-0 overflow-hidden border-2 transition-colors ${
                    i === activeIndex ? 'border-gold' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
