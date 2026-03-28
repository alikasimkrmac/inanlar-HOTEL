import { ROOMS } from '@/lib/constants'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import RoomGallery from '@/components/sections/rooms/RoomGallery'
import RoomDetail from '@/components/sections/rooms/RoomDetail'
import RoomFeatures from '@/components/sections/rooms/RoomFeatures'
import OtherRooms from '@/components/sections/rooms/OtherRooms'

export async function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const room = ROOMS.find((r) => r.slug === slug)
  if (!room) return {}
  return {
    title: `${room.name} — İnanlar City Hotel`,
    description: room.description,
  }
}

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const room = ROOMS.find((r) => r.slug === slug)
  if (!room) notFound()

  return (
    <main>
      <Navbar />
      <RoomGallery room={room} />
      <RoomDetail room={room} />
      <RoomFeatures />
      <OtherRooms currentSlug={room.slug} />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
