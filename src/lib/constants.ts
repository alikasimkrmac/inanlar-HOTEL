export const SITE_CONFIG = {
  name: 'İnanlar City Hotel',
  tagline: 'Trabzon\'daki Adresiniz',
  since: '1974',
  phone: '+90 462 888 45 45',
  whatsapp: '+90 530 722 95 45',
  email: 'info@inanlarcity.com',
  address: 'Kaşüstü Mah. Fabrika Sok. No 1, Yomra / Trabzon / Türkiye',
  mapsUrl: 'https://maps.app.goo.gl/nxT3ByYRs3yx46bZ9',
  reservationUrl: 'https://inanlarcity.rezervasyonal.com/',
  social: {
    instagram: 'https://www.instagram.com/inanlarcity',
    facebook: 'https://www.facebook.com/inanlarcity',
    twitter: 'https://www.twitter.com/inanlarcity',
    youtube: 'https://www.youtube.com/@inanlarcity',
  },
}

export const NAV_ITEMS = [
  { label: 'Ana Sayfa', href: '/' },
  {
    label: 'Odalar',
    href: '/odalar',
    children: [
      { label: 'Double Room', href: '/odalar/double-room', size: '30 m²' },
      { label: 'Family Room', href: '/odalar/family-room', size: '45 m²' },
      { label: '1+1 Family Suit', href: '/odalar/family-suit', size: '50 m²' },
      { label: 'Roof Room', href: '/odalar/roof-room', size: '30 m²' },
    ],
  },
  { label: 'Dobos Lounge', href: '/dobos-lounge' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'İletişim', href: '/iletisim' },
]

export const ROOMS = [
  {
    slug: 'double-room',
    name: 'Double Room',
    size: 30,
    description: 'Modern konfor ve şehir manzarasıyla dinlendirici bir konaklama.',
    images: [
      'https://www.inanlarcity.com/assets/images/room/double/01.jpg',
      'https://www.inanlarcity.com/assets/images/room/double/02.jpg',
      'https://www.inanlarcity.com/assets/images/room/double/03.jpg',
    ],
  },
  {
    slug: 'family-room',
    name: 'Family Room',
    size: 45,
    description: 'Geniş alanı ve aile dostu tasarımıyla mükemmel bir aile deneyimi.',
    images: [
      'https://www.inanlarcity.com/assets/images/room/family/01.jpg',
      'https://www.inanlarcity.com/assets/images/room/family/02.jpg',
      'https://www.inanlarcity.com/assets/images/room/family/03.jpg',
    ],
  },
  {
    slug: 'family-suit',
    name: '1+1 Family Suit',
    size: 50,
    description: 'Ayrı oturma odası ve suite konforuyla ayrıcalıklı bir deneyim.',
    images: [
      'https://www.inanlarcity.com/assets/images/room/familysuit/01.jpg',
      'https://www.inanlarcity.com/assets/images/room/familysuit/02.jpg',
      'https://www.inanlarcity.com/assets/images/room/familysuit/03.jpg',
    ],
  },
  {
    slug: 'roof-room',
    name: 'Roof Room',
    size: 30,
    description: 'Çatı katının eşsiz manzarasıyla unutulmaz bir konaklama.',
    images: [
      'https://www.inanlarcity.com/assets/images/room/roof/01.jpg',
      'https://www.inanlarcity.com/assets/images/room/roof/02.jpg',
      'https://www.inanlarcity.com/assets/images/room/roof/03.jpg',
    ],
  },
]

export const SERVICES = [
  { icon: 'clock', title: '24 Saat Oda Servisi', description: 'Saat fark etmeksizin emrinizdeyiz.' },
  { icon: 'sparkles', title: 'Temizlik & Kuru Temizleme', description: 'Temizlik, ütü ve kuru temizleme hizmetleri.' },
  { icon: 'wifi', title: 'Wi-Fi Bağlantısı', description: 'Oda ve ortak alanlarda hızlı internet.' },
  { icon: 'shield', title: '7/24 Güvenlik', description: 'Kesintisiz güvenlik hizmeti.' },
  { icon: 'utensils', title: 'Dobos Lounge', description: 'Eşsiz lezzetler sunan özel restoranımız.' },
  { icon: 'car', title: 'VIP Transfer', description: 'Havaalanı ve gezi transferleri.' },
  { icon: 'languages', title: 'Tercüman', description: 'İngilizce & Arapça konuşan personel.' },
  { icon: 'map', title: 'Tur Hizmeti', description: 'Karadeniz\'in güzelliklerini keşfedin.' },
]

export const MENU_ITEMS = {
  kahvalti: [
    { name: 'Karadeniz Serpme Kahvaltısı', description: 'Bölgenin taze ürünleriyle hazırlanan zengin serpme tabağı', tag: 'Özel' },
    { name: 'Mısır Ekmeği & Tereyağ', description: 'Fırından yeni çıkmış mısır ekmeği, köy tereyağı ile', tag: null },
    { name: 'Kaygana', description: 'Geleneksel Karadeniz omlet, taze otlar ile', tag: 'Geleneksel' },
    { name: 'Kuymak', description: 'Mısır unu ve peynirle hazırlanan Karadeniz klasiği', tag: 'Geleneksel' },
    { name: 'Taze Meyve Tabağı', description: 'Mevsim meyvelerinden özenle hazırlanan tabak', tag: null },
    { name: 'Menemen', description: 'Domates, biber ve yumurta ile klasik lezzet', tag: null },
  ],
  anaYemekler: [
    { name: 'Hamsi Tava', description: 'Mısır unuyla kaplı, altın kıvamında kızartılmış hamsi', tag: 'Şef Önerisi' },
    { name: 'Karadeniz Pidesi', description: 'Fırında açık pide, kıyma ve kaşar peyniri', tag: null },
    { name: 'Kuzu Tandır', description: '12 saat pişirilmiş kuzu, sebzeli pilav ile', tag: 'Özel' },
    { name: 'Izgara Alabalık', description: 'Yerel alabalık, mevsim salata ve limon ile', tag: null },
    { name: 'Karadeniz Çorbası', description: 'Geleneksel tarife göre hazırlanan günlük çorba', tag: null },
    { name: 'Sebzeli Güveç', description: 'Mevsim sebzeleri, domates sosu ile fırın güveci', tag: 'Vejetaryen' },
  ],
  icecekler: [
    { name: 'Türk Çayı', description: 'Doğu Karadeniz çayından demlenmiş geleneksel çay', tag: null },
    { name: 'Türk Kahvesi', description: 'Geleneksel sunumla, lokum ikramıyla', tag: null },
    { name: 'Taze Sıkma Meyve Suları', description: 'Günlük taze sıkılmış mevsim meyveleri', tag: 'Taze' },
    { name: 'Ayran', description: 'Soğuk, köpüklü geleneksel ayran', tag: null },
    { name: 'Bitki Çayları', description: 'Ihlamur, nane, ada çayı ve daha fazlası', tag: null },
    { name: 'Soğuk İçecekler', description: 'Çeşitli meşrubat ve limonata seçenekleri', tag: null },
  ],
  tatlilar: [
    { name: 'Dobos Torte', description: 'Restoranımıza adını veren özel pasta', tag: 'İmza' },
    { name: 'Fındıklı Baklava', description: 'Karadeniz fındığıyla hazırlanan özel baklava', tag: 'Özel' },
    { name: 'Muhallebi', description: 'Gül suyu aromalı geleneksel muhallebi', tag: null },
    { name: 'Kazandibi', description: 'Karamelize tavuk göğsü tatlısı', tag: null },
    { name: 'Dondurma Tabağı', description: 'Günlük çeşitli dondurma topları', tag: null },
    { name: 'Sütlaç', description: 'Fırında pişirilmiş geleneksel sütlaç', tag: null },
  ],
}

export const TOURS = [
  {
    slug: 'uzungol',
    name: 'Uzungöl',
    duration: 'Tam Gün (8 Saat)',
    description:
      "Karadeniz'in incisi Uzungöl'ün büyüleyici manzarası ve doğasını keşfedin. Yemyeşil ormanlar ve kristal berraklığındaki gölün kıyısında unutulmaz anlar yaşayın.",
    image: 'https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg',
    highlights: ['Uzungöl Gölü', 'Orman Yürüyüşü', 'Yerel Lezzetler'],
  },
  {
    slug: 'sumela',
    name: 'Sümela Manastırı',
    duration: 'Yarım Gün (4 Saat)',
    description:
      "Karadeniz dağlarının yamaçlarına işlenmiş tarihi Sümela Manastırı'nı keşfedin. Binlerce yıllık tarihi ve olağanüstü mimarisiyle size nefes kesici bir deneyim sunar.",
    image: 'https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg',
    highlights: ['Tarihi Manastır', 'Dağ Manzarası', 'Rehberli Tur'],
  },
  {
    slug: 'trabzon-sehir',
    name: 'Trabzon Şehir Turu',
    duration: 'Yarım Gün (3 Saat)',
    description:
      "Trabzon'un tarihi ve kültürel zenginliklerini keşfedin. Ayasofya'dan Atatürk Köşkü'ne, çarşıdan sahile şehrin tüm güzelliklerini görün.",
    image: 'https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg',
    highlights: ['Trabzon Ayasofya', 'Atatürk Köşkü', 'Tarihi Çarşı'],
  },
  {
    slug: 'ayder',
    name: 'Ayder Yaylası',
    duration: 'Tam Gün (10 Saat)',
    description:
      "Karadeniz'in en güzel yaylalarından Ayder'de doğanın kalbinde bir gün geçirin. Sıcak su kaynakları ve yemyeşil doğasıyla benzersiz bir deneyim sizi bekliyor.",
    image: 'https://www.inanlarcity.com/assets/images/background/anasayfa01.jpg',
    highlights: ['Termal Sular', 'Yayla Havası', 'Doğa Yürüyüşü'],
  },
]

export const GENERAL_INFO = [
  { number: '01', value: '14:00 / 12:00', label: 'Otel Giriş/Çıkış' },
  { number: '02', value: '07:30 / 10:30', label: 'Açık Büfe Kahvaltı' },
  { number: '03', value: 'Kabul Edilmiyor', label: 'Evcil Hayvan' },
  { number: '04', value: 'Gerekli', label: 'Evlilik Cüzdanı' },
  { number: '05', value: 'Ücretsiz', label: 'Vale & Otopark' },
  { number: '06', value: 'Odalarda İçilmez', label: 'Sigara' },
]
