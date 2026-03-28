'use client'

import { cn } from '@/lib/utils'

const FILTERS = [
  { label: 'Tümü', slug: null },
  { label: 'Double', slug: 'double-room' },
  { label: 'Family', slug: 'family-room' },
  { label: 'Family Suit', slug: 'family-suit' },
  { label: 'Roof', slug: 'roof-room' },
]

interface RoomsFilterProps {
  active: string | null
  onFilter: (slug: string | null) => void
}

export default function RoomsFilter({ active, onFilter }: RoomsFilterProps) {
  return (
    <div className="bg-bg-secondary border-b border-gold/10 py-5 sticky top-[72px] z-40">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="flex gap-3 justify-center flex-wrap">
          {FILTERS.map((filter) => {
            const isActive = active === filter.slug
            return (
              <button
                key={filter.label}
                onClick={() => onFilter(filter.slug)}
                className={cn(
                  'font-didact text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-300',
                  isActive
                    ? 'bg-gold text-bg-primary'
                    : 'border border-gold/30 text-text-muted hover:border-gold hover:text-gold'
                )}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
