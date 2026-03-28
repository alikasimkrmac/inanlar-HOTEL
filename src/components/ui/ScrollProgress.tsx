'use client'

import { useScroll, useSpring, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed right-0 top-0 bottom-0 w-[2px] origin-top z-[9998]"
      style={{
        scaleY,
        backgroundColor: '#C9A84C',
        transformOrigin: 'top',
      }}
    />
  )
}
