import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import ServicesHero from '@/components/sections/services/ServicesHero'
import ServicesGrid from '@/components/sections/services/ServicesGrid'
import VIPTransfer from '@/components/sections/services/VIPTransfer'
import Translation from '@/components/sections/services/Translation'
import GeneralInfo from '@/components/sections/GeneralInfo'
import ServicesCTA from '@/components/sections/services/ServicesCTA'

export const metadata: Metadata = {
  title: 'Hizmetler — İnanlar City Hotel',
  description:
    "24 saat oda servisi, VIP transfer, tercümanlık ve daha fazlası. İnanlar City Hotel'in sunduğu tüm hizmetleri keşfedin.",
}

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <ServicesHero />
      <ServicesGrid />
      <VIPTransfer />
      <Translation />
      <GeneralInfo />
      <ServicesCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
