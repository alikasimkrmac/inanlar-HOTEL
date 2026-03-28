import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Didact_Gothic } from 'next/font/google'
import './globals.css'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'
import PageTransition from '@/components/providers/PageTransition'
import GSAPProvider from '@/components/providers/GSAPProvider'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgress from '@/components/ui/ScrollProgress'
import Preloader from '@/components/layout/Preloader'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const didact = Didact_Gothic({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-didact',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'İnanlar City Hotel — Trabzon\'daki Adresiniz',
  description: '1974\'den günümüze Trabzon\'un kalbinde lüks konaklama deneyimi. Dobos Lounge, Karadeniz turları ve VIP hizmetlerle İnanlar City Hotel.',
  keywords: ['Trabzon otel', 'Trabzon hotel', 'İnanlar City Hotel', 'Yomra otel', 'Karadeniz otel'],
  openGraph: {
    title: 'İnanlar City Hotel',
    description: 'Trabzon\'daki Adresiniz — Est. 1974',
    images: ['https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${cormorant.variable} ${inter.variable} ${didact.variable}`}>
      <body>
        {/* Skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[99999] focus:px-4 focus:py-2 focus:bg-gold focus:text-bg-primary focus:font-didact focus:text-xs focus:tracking-widest"
        >
          İçeriğe geç
        </a>
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <SmoothScrollProvider>
          <PageTransition>
            <GSAPProvider>
              <div id="main-content">
                {children}
              </div>
            </GSAPProvider>
          </PageTransition>
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
