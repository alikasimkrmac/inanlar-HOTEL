'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'
import type { Room } from '@/types'

const ROOM_DESCRIPTIONS: Record<string, string> = {
  'double-room':
    'Modern tasarımı ve şehir manzarasıyla dinlendirici bir konaklama deneyimi sunan Double Room, 30 m² alanıyla iki kişiye konforlu bir yaşam alanı sağlar. Özenle seçilmiş mobilyalar ve sıcak renk paleti ile kendinizi evinizde hissedeceksiniz.',
  'family-room':
    '45 m² geniş alanıyla ailenizin tüm ihtiyaçlarını karşılayan Family Room, çocuklu aileler için özel olarak tasarlanmıştır. Geniş yatak düzeni ve depolama alanlarıyla rahat bir aile konaklaması sağlar.',
  'family-suit':
    '50 m² alana sahip 1+1 Family Suit, ayrı oturma odası ile suite konforunu ev rahatlığıyla birleştirir. İş seyahati veya uzun konaklamalar için ideal olan bu oda, ayrıcalıklı bir deneyim sunar.',
  'roof-room':
    'Binanın en üst katında yer alan Roof Room, Trabzon şehrine ve çevresine uzanan panoramik manzarasıyla misafirlerimize unutulmaz anlar yaşatır. 30 m² alanı ve özel konumuyla romantik veya kaçış konaklamaları için mükemmel bir seçimdir.',
}

const FEATURES = [
  'Ücretsiz Wi-Fi',
  'Klima',
  'LED TV',
  'Minibar',
  'Özel Banyo',
  'Saç Kurutma Makinesi',
  'Günlük Temizlik',
  '24 Saat Oda Servisi',
]

interface RoomDetailProps {
  room: Room
}

export default function RoomDetail({ room }: RoomDetailProps) {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-12">
          {/* Left - Details (55%) */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <nav className="flex items-center gap-2 font-didact text-xs tracking-widest text-text-muted mb-6">
              <Link href="/" className="hover:text-gold transition-colors">
                Ana Sayfa
              </Link>
              <span>/</span>
              <Link href="/odalar" className="hover:text-gold transition-colors">
                Odalar
              </Link>
              <span>/</span>
              <span className="text-gold">{room.name}</span>
            </nav>

            <SectionLabel>Oda Detayı</SectionLabel>
            <h1 className="font-cormorant text-display-md text-text-primary mt-2">
              {room.name}
            </h1>

            <span className="inline-block font-didact text-[10px] tracking-[0.25em] uppercase text-gold border border-gold/30 px-3 py-1 mt-4">
              {room.size} m²
            </span>

            <GoldDivider className="w-24 my-6" />

            <p className="font-inter text-sm text-text-muted leading-relaxed">
              {ROOM_DESCRIPTIONS[room.slug] || room.description}
            </p>

            {/* Features */}
            <h3 className="font-didact text-xs tracking-widest uppercase text-gold mt-8">
              Oda Özellikleri
            </h3>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {FEATURES.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <Check size={14} className="text-gold flex-shrink-0" />
                  <span className="font-inter text-sm text-text-muted">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Reservation box (45%) */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-8 border border-gold/20 sticky top-24">
              {/* Price */}
              <div className="mb-6">
                <span className="font-didact text-xs text-text-muted">
                  Gecelik fiyat için
                </span>
                <p className="font-cormorant text-2xl text-gold mt-1">
                  Lütfen iletişime geçin
                </p>
              </div>

              {/* Quick info */}
              <div className="flex flex-col gap-3 mb-6">
                {[
                  { label: 'Oda tipi', value: room.name },
                  { label: 'Alan', value: `${room.size} m²` },
                  { label: 'Giriş', value: '14:00' },
                  { label: 'Çıkış', value: '12:00' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between border-b border-gold/10 pb-3"
                  >
                    <span className="font-didact text-xs tracking-wider text-text-muted">
                      {item.label}
                    </span>
                    <span className="font-didact text-xs tracking-wider text-text-primary">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <GoldDivider className="my-6" />

              {/* Buttons */}
              <div className="flex flex-col gap-3">
                <Button variant="gold" href={SITE_CONFIG.reservationUrl} className="w-full">
                  REZERVASYON YAP
                </Button>
                <Button
                  variant="outline"
                  href={`https://api.whatsapp.com/send?phone=${SITE_CONFIG.whatsapp.replace(/[^0-9]/g, '')}`}
                  className="w-full"
                >
                  WHATSAPP İLE YAZ
                </Button>
                <Button
                  variant="ghost"
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
                  className="w-full text-center"
                >
                  {SITE_CONFIG.phone}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
