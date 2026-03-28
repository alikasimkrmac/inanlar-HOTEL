import Button from '@/components/ui/Button'
import GoldDivider from '@/components/ui/GoldDivider'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-bg-primary flex flex-col items-center justify-center text-center px-6">
      {/* Büyük 404 */}
      <p className="font-cormorant text-[180px] leading-none text-gold/10 select-none">
        404
      </p>

      {/* İçerik */}
      <div className="-mt-8 relative z-10">
        <p className="section-label mb-4">Sayfa Bulunamadı</p>
        <h1 className="font-cormorant text-display-md text-text-primary mb-4">
          KAYBOLDUĞUNUZ GİBİ
          <br />
          GÖRÜNÜYORSUNUZ
        </h1>
        <GoldDivider className="w-32 mx-auto my-6" />
        <p className="font-inter text-sm text-text-muted max-w-md mx-auto mb-8">
          Aradığınız sayfa bulunamadı. Ana sayfaya dönerek
          oteli keşfetmeye devam edebilirsiniz.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="gold" href="/">ANA SAYFAYA DÖN</Button>
          <Button variant="outline" href="/iletisim">İLETİŞİM</Button>
        </div>
      </div>
    </main>
  )
}
