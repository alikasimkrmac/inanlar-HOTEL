'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'gold' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
}

export default function Button({
  children,
  variant = 'gold',
  size = 'md',
  href,
  onClick,
  className,
}: ButtonProps) {
  const base = 'relative inline-flex items-center justify-center overflow-hidden tracking-widest uppercase font-didact text-xs transition-all duration-500'

  const variants = {
    gold: 'bg-gold text-bg-primary hover:bg-gold-light',
    outline: 'border border-gold text-gold hover:bg-gold hover:text-bg-primary',
    ghost: 'text-text-muted hover:text-gold',
  }

  const sizes = {
    sm: 'px-6 py-2.5',
    md: 'px-8 py-3.5',
    lg: 'px-12 py-5',
  }

  const Component = href ? 'a' : 'button'

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      <Component
        href={href}
        onClick={onClick}
        className={cn(base, variants[variant], sizes[size], className)}
      >
        {/* Shimmer effect */}
        <span
          className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
            backgroundSize: '200% auto',
            animation: 'shimmer 1.5s linear infinite',
          }}
        />
        <span className="relative z-10">{children}</span>
      </Component>
    </motion.div>
  )
}
