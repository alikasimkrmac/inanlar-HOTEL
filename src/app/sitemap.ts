import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://www.inanlarcity.com', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://www.inanlarcity.com/odalar', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: 'https://www.inanlarcity.com/odalar/double-room', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.inanlarcity.com/odalar/family-room', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.inanlarcity.com/odalar/family-suit', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.inanlarcity.com/odalar/roof-room', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.inanlarcity.com/dobos-lounge', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://www.inanlarcity.com/hizmetler', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://www.inanlarcity.com/karadeniz', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://www.inanlarcity.com/galeri', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: 'https://www.inanlarcity.com/hakkimizda', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.inanlarcity.com/iletisim', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ]
}
