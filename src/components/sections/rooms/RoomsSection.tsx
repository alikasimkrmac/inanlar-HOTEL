'use client'

import { useState, useMemo } from 'react'
import { ROOMS } from '@/lib/constants'
import RoomsFilter from './RoomsFilter'
import RoomsGrid from './RoomsGrid'

export default function RoomsSection() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  const filteredRooms = useMemo(
    () => (activeFilter ? ROOMS.filter((r) => r.slug === activeFilter) : ROOMS),
    [activeFilter]
  )

  return (
    <>
      <RoomsFilter active={activeFilter} onFilter={setActiveFilter} />
      <section className="py-section px-6 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <RoomsGrid rooms={filteredRooms} />
        </div>
      </section>
    </>
  )
}
