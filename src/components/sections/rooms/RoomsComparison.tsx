'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const columns = ['Double Room', 'Family Room', 'Family Suit', 'Roof Room']

const rows = [
  { label: 'Alan', values: ['30 m²', '45 m²', '50 m²', '30 m²'] },
  { label: 'Kişi', values: ['2', '4', '3', '2'] },
  { label: 'Manzara', values: ['Şehir', 'Bahçe', 'Şehir', 'Panoramik'] },
  { label: 'Oturma Alanı', values: [false, false, true, false] },
  { label: 'Balkon', values: [false, false, false, true] },
  { label: 'Üst Kat', values: [false, false, false, true] },
  { label: 'Aile Uygun', values: [false, true, true, false] },
]

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === 'string') {
    return <span className="font-inter text-sm text-text-muted">{value}</span>
  }
  if (value) {
    return <Check size={16} className="text-gold mx-auto" />
  }
  return <span className="text-text-muted opacity-30">—</span>
}

export default function RoomsComparison() {
  return (
    <section className="py-section px-6 lg:px-16">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <SectionLabel>Oda Karşılaştırması</SectionLabel>
          </div>
          <h2 className="font-cormorant text-display-md text-text-primary mt-2">
            SİZE EN UYGUN ODA
          </h2>
        </motion.div>

        <motion.div
          className="overflow-x-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <table className="w-full min-w-[640px] border border-gold/10">
            <thead>
              <tr className="bg-bg-secondary">
                <th className="py-4 px-6 text-left" />
                {columns.map((col) => (
                  <th
                    key={col}
                    className="py-4 px-6 text-center font-cormorant text-lg text-gold font-normal"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={`border-b border-gold/10 ${
                    i % 2 === 1 ? 'bg-bg-secondary/50' : ''
                  }`}
                >
                  <td className="py-4 px-6 font-inter text-sm text-text-muted">
                    {row.label}
                  </td>
                  {row.values.map((val, j) => (
                    <td key={j} className="py-4 px-6 text-center">
                      <CellValue value={val} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
