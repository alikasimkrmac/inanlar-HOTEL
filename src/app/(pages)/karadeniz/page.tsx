import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import BlackSeaHero from '@/components/sections/blacksea/BlackSeaHero'
import WhyUs from '@/components/sections/blacksea/WhyUs'
import TourCards from '@/components/sections/blacksea/TourCards'
import BlackSeaGallery from '@/components/sections/blacksea/BlackSeaGallery'
import BlackSeaCTA from '@/components/sections/blacksea/BlackSeaCTA'

export const metadata: Metadata = {
  title: "Karadeniz'i Keşfedin — İnanlar City Hotel",
  description:
    "Uzungöl, Sümela Manastırı, Ayder Yaylası ve Trabzon şehir turları. Profesyonel rehberler eşliğinde Karadeniz'i keşfedin.",
}

export default function BlackSeaPage() {
  return (
    <main>
      <Navbar />
      <BlackSeaHero />
      <WhyUs />
      <TourCards />
      <BlackSeaGallery />
      <BlackSeaCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
