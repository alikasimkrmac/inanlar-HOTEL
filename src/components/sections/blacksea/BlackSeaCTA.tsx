'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import GoldDivider from '@/components/ui/GoldDivider'
import Button from '@/components/ui/Button'

export default function BlackSeaCTA() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section ref={ref} className="relative h-[60vh] overflow-hidden">
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg"
          alt="Karadeniz Turu"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-bg-primary/75" />

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionLabel>Tur Rezervasyonu</SectionLabel>
        <h2 className="font-cormorant text-display-md text-text-primary mt-2">
          KARADENİZ&apos;İ
          <br />
          BİZİMLE KEŞFEDİN
        </h2>
        <GoldDivider className="w-32 mx-auto my-6" />
        <p className="font-inter text-sm text-text-muted max-w-md mx-auto">
          Tur programlarımız ve fiyatlarımız hakkında detaylı bilgi almak için
          WhatsApp&apos;tan yazın.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap mt-8">
          <Button
            variant="gold"
            href="https://api.whatsapp.com/send?phone=905307229545&text=Karadeniz%20turu%20hakkında%20bilgi%20almak%20istiyorum"
          >
            WHATSAPP İLE YAZ
          </Button>
          <Button variant="outline" href="tel:+904628884545">
            BİZİ ARAYIN
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
