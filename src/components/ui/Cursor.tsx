'use client'

import { useEffect, useRef, useState } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const rx = useRef(0)
  const ry = useRef(0)
  const mx = useRef(0)
  const my = useRef(0)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const checkEligibility = () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const isCoarse = window.matchMedia('(pointer: coarse)').matches
      const isFine = window.matchMedia('(pointer: fine)').matches
      const isDesktop = window.innerWidth > 900
      return !prefersReduced && isFine && !isCoarse && isDesktop
    }

    const updateEligibility = () => setEnabled(checkEligibility())
    updateEligibility()

    window.addEventListener('resize', updateEligibility, { passive: true })
    const mqlReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqlPointer = window.matchMedia('(pointer: coarse)')

    mqlReduced.addEventListener?.('change', updateEligibility)
    mqlPointer.addEventListener?.('change', updateEligibility)

    return () => {
      window.removeEventListener('resize', updateEligibility)
      mqlReduced.removeEventListener?.('change', updateEligibility)
      mqlPointer.removeEventListener?.('change', updateEligibility)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor')
      return
    }

    document.body.classList.add('has-custom-cursor')

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, .proj-card, .skill-card, .cert-card, .blog-card, .help-topic-pill'

    let lastTarget: EventTarget | null = null
    let lastHover = false
    let raf = 0

    const setHover = (active: boolean) => {
      if (active === lastHover) return
      lastHover = active
      dotRef.current?.classList.toggle('is-hover', active)
      ringRef.current?.classList.toggle('is-hover', active)
    }

    const setHidden = (hidden: boolean) => {
      dotRef.current?.classList.toggle('is-hidden', hidden)
      ringRef.current?.classList.toggle('is-hidden', hidden)
    }

    const animateRing = () => {
      const dx = mx.current - rx.current
      const dy = my.current - ry.current
      rx.current += dx * 0.16
      ry.current += dy * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx.current}px, ${ry.current}px, 0) translate(-50%, -50%)`
      }
      // Stop loop once settled instead of spinning continuously while idle
      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        raf = requestAnimationFrame(animateRing)
      } else {
        rx.current = mx.current
        ry.current = my.current
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${mx.current}px, ${my.current}px, 0) translate(-50%, -50%)`
        }
        raf = 0
      }
    }

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(animateRing)
    }

    const move = (e: MouseEvent) => {
      mx.current = e.clientX
      my.current = e.clientY
      setHidden(false)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }
      if (e.target !== lastTarget) {
        lastTarget = e.target
        const target = e.target as Element | null
        setHover(Boolean(target?.closest(interactiveSelector)))
      }
      startLoop()
    }

    const handleLeave = () => setHidden(true)
    const handleEnter = () => setHidden(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={dotRef} className="cur" id="cur" aria-hidden="true" />
      <div ref={ringRef} className="cur-ring" id="curRing" aria-hidden="true" />
    </>
  )
}
