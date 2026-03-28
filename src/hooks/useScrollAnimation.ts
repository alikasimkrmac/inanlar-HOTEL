'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation() {
  useEffect(() => {
    // Tüm [data-animate] elementlerine otomatik animasyon
    const elements = document.querySelectorAll('[data-animate]')

    elements.forEach((el) => {
      const type = el.getAttribute('data-animate')
      const delay = parseFloat(el.getAttribute('data-delay') || '0')

      const fromVars: gsap.TweenVars = { opacity: 0 }
      const toVars: gsap.TweenVars = {
        opacity: 1,
        duration: 0.9,
        delay,
        ease: 'power3.out',
      }

      if (type === 'fade-up') {
        fromVars.y = 50
        toVars.y = 0
      } else if (type === 'fade-left') {
        fromVars.x = -60
        toVars.x = 0
      } else if (type === 'fade-right') {
        fromVars.x = 60
        toVars.x = 0
      } else if (type === 'scale-in') {
        fromVars.scale = 0.85
        toVars.scale = 1
      }

      gsap.fromTo(el, fromVars, {
        ...toVars,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      })
    })

    // Başlık harfleri parçalı animasyon
    const splitHeadings = document.querySelectorAll('[data-split]')
    splitHeadings.forEach((heading) => {
      const text = heading.textContent || ''
      const words = text.split(' ')
      heading.innerHTML = words
        .map((word) => `<span class="inline-block overflow-hidden"><span class="inline-block">${word}</span></span>`)
        .join(' ')

      const spans = heading.querySelectorAll('span > span')
      gsap.fromTo(
        spans,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])
}
