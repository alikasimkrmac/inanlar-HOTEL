import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import DobosHero from '@/components/sections/dobos/DobosHero'
import DobosAbout from '@/components/sections/dobos/DobosAbout'
import DobosMenu from '@/components/sections/dobos/DobosMenu'
import DobosGallery from '@/components/sections/dobos/DobosGallery'
import DobosHours from '@/components/sections/dobos/DobosHours'
import DobosCTA from '@/components/sections/dobos/DobosCTA'

export const metadata: Metadata = {
  title: 'Dobos Lounge — İnanlar City Hotel',
  description:
    'Karadeniz mutfağının eşsiz lezzetlerini modern bir yorumla sunan Dobos Lounge restoranı. Kahvaltıdan akşam yemeğine her öğün için rezervasyon yapın.',
}

export default function DobosLoungePage() {
  return (
    <main>
      <Navbar />
      <DobosHero />
      <DobosAbout />
      <DobosMenu />
      <DobosGallery />
      <DobosHours />
      <DobosCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
