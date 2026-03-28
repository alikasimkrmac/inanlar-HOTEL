'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const navLinkClass = 'font-didact text-[11px] tracking-[0.2em] uppercase text-text-muted hover:text-gold transition-colors duration-300 cursor-pointer'

  const leftItems = NAV_ITEMS.slice(0, 3)
  const rightItems = NAV_ITEMS.slice(3)

  return (
    <>
      <nav
        aria-label="Ana navigasyon"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bg-primary/80 backdrop-blur-md border-b border-gold/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Desktop */}
          <div className="hidden lg:flex items-center justify-between h-20">
            {/* Left nav */}
            <div className="flex items-center gap-8 flex-1">
              {leftItems.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && setDropdownOpen(true)}
                  onMouseLeave={() => item.children && setDropdownOpen(false)}
                >
                  <Link href={item.href} className={navLinkClass}>
                    {item.label}
                    {item.children && ' ▾'}
                  </Link>

                  {/* Dropdown */}
                  {item.children && (
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-56 glass-card p-2"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="flex items-center justify-between px-4 py-3 border-l-2 border-transparent hover:border-gold hover:bg-gold/5 transition-all duration-200"
                            >
                              <span className="font-didact text-[11px] tracking-[0.15em] uppercase text-text-muted hover:text-text-primary transition-colors">
                                {child.label}
                              </span>
                              {child.size && (
                                <span className="font-didact text-[10px] text-gold/60">
                                  {child.size}
                                </span>
                              )}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Center logo */}
            <Link href="/" className="mx-8 shrink-0">
              <Image
                src="https://www.inanlarcity.com/assets/images/logo.png"
                alt="İnanlar City Hotel Ana Sayfaya Dön"
                width={140}
                height={60}
                className="object-contain"
              />
            </Link>

            {/* Right nav */}
            <div className="flex items-center gap-8 flex-1 justify-end">
              {rightItems.map((item) => (
                <Link key={item.href} href={item.href} className={navLinkClass}>
                  {item.label}
                </Link>
              ))}

              {/* Language switcher */}
              <div className="flex items-center gap-1.5 font-didact text-[10px] tracking-widest">
                <button className="text-gold uppercase">TR</button>
                <span className="text-text-muted">|</span>
                <button className="text-text-muted hover:text-gold transition-colors uppercase">EN</button>
              </div>

              {/* CTA */}
              <Button variant="outline" size="sm" href={SITE_CONFIG.reservationUrl}>
                Rezervasyon Yap
              </Button>
            </div>
          </div>

          {/* Mobile */}
          <div className="flex lg:hidden items-center justify-between h-16">
            <Link href="/">
              <Image
                src="https://www.inanlarcity.com/assets/images/logo.png"
                alt="İnanlar City Hotel"
                width={100}
                height={44}
                className="object-contain"
              />
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Menüyü aç"
              className="text-text-primary p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[9999] bg-bg-primary flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-gold/10">
              <Image
                src="https://www.inanlarcity.com/assets/images/logo.png"
                alt="İnanlar City Hotel"
                width={100}
                height={44}
                className="object-contain"
              />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Menüyü kapat"
                aria-expanded={mobileOpen}
                className="text-text-primary p-2"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 gap-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-cormorant text-3xl text-text-primary hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="flex flex-col items-center gap-2 mt-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="font-didact text-xs tracking-widest uppercase text-text-muted hover:text-gold transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <Button variant="outline" href={SITE_CONFIG.reservationUrl}>
                  Rezervasyon Yap
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 mt-2 font-didact text-xs tracking-widest"
              >
                <button className="text-gold uppercase">TR</button>
                <span className="text-text-muted">|</span>
                <button className="text-text-muted uppercase">EN</button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
