import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Hero from '@/components/sections/Hero'
import InfoBar from '@/components/sections/InfoBar'
import AboutSnippet from '@/components/sections/AboutSnippet'
import RoomsSlider from '@/components/sections/RoomsSlider'
import DobosLounge from '@/components/sections/DobosLounge'
import Services from '@/components/sections/Services'
import BlackSea from '@/components/sections/BlackSea'
import GeneralInfo from '@/components/sections/GeneralInfo'
import GalleryPreview from '@/components/sections/GalleryPreview'
import Location from '@/components/sections/Location'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <InfoBar />
      <AboutSnippet />
      <RoomsSlider />
      <DobosLounge />
      <Services />
      <BlackSea />
      <GeneralInfo />
      <GalleryPreview />
      <Location />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
