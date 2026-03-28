import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import RoomsHero from '@/components/sections/rooms/RoomsHero'
import RoomsSection from '@/components/sections/rooms/RoomsSection'
import RoomsComparison from '@/components/sections/rooms/RoomsComparison'
import RoomsCTA from '@/components/sections/rooms/RoomsCTA'

export const metadata = {
  title: 'Odalar — İnanlar City Hotel',
  description:
    'Double Room, Family Room, Family Suit ve Roof Room seçenekleriyle İnanlar City Hotel\'de konforlu konaklama.',
}

export default function RoomsPage() {
  return (
    <main>
      <Navbar />
      <RoomsHero />
      <RoomsSection />
      <RoomsComparison />
      <RoomsCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
