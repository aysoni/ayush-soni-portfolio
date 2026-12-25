'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'

const RADIUS = 19
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const circleRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    let rafId = 0

    const update = () => {
      rafId = 0
      const y = window.scrollY
      const show = y > 400
      setVisible((prev) => (prev === show ? prev : show))
      if (circleRef.current) {
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
        circleRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress))
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      onScroll()
    }

    measure()
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    resizeObserver?.observe(document.body)
    window.addEventListener('resize', measure, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          whileTap={{ scale: 0.92 }}
        >
          <svg className="back-to-top-ring" viewBox="0 0 44 44" aria-hidden="true">
            <circle className="back-to-top-track" cx="22" cy="22" r={RADIUS} />
            <circle
              ref={circleRef}
              className="back-to-top-progress"
              cx="22"
              cy="22"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE}
            />
          </svg>
          <svg
            className="back-to-top-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="M5 12l7-7 7 7" />
          </svg>
        </m.button>
      )}
    </AnimatePresence>
  )
}
