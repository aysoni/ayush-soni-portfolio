'use client'

import { useEffect, useRef } from 'react'

interface NodePoint {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  colorIdx: number
  pulse: number
}

interface Packet {
  from: number
  to: number
  progress: number
  speed: number
  colorIdx: number
}

interface Palette {
  dotGrid: string
  nodeColors: [string, string, string]
  edgeRgb: string
  pointerRgb: string
  nodeAlpha: number
  edgeMaxAlpha: number
  packetAlpha: number
}

const DARK_PALETTE: Palette = {
  dotGrid: 'rgba(56, 189, 248, 0.085)',
  nodeColors: ['56, 189, 248', '52, 211, 153', '129, 140, 248'],
  edgeRgb: '56, 189, 248',
  pointerRgb: '56, 189, 248',
  nodeAlpha: 0.65,
  edgeMaxAlpha: 0.16,
  packetAlpha: 0.9,
}

const LIGHT_PALETTE: Palette = {
  dotGrid: 'rgba(15, 23, 42, 0.06)',
  nodeColors: ['184, 134, 11', '5, 150, 105', '139, 111, 71'],
  edgeRgb: '184, 134, 11',
  pointerRgb: '184, 134, 11',
  nodeAlpha: 0.52,
  edgeMaxAlpha: 0.14,
  packetAlpha: 0.85,
}

export function BackgroundCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const isLowPower =
      typeof navigator !== 'undefined' &&
      'hardwareConcurrency' in navigator &&
      (navigator.hardwareConcurrency as number) <= 2

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const getNodeCount = () => {
      const areaFactor = Math.round((width * height) / 26000)
      const cap = width < 768 || isLowPower ? 26 : 56
      const floor = width < 768 ? 16 : 28
      return Math.max(floor, Math.min(cap, areaFactor))
    }

    const getLinkDist = () => (width < 768 ? 125 : 165)

    let nodes: NodePoint[] = []
    let packets: Packet[] = []

    const initNetwork = () => {
      const count = getNodeCount()
      nodes = Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.16 + Math.random() * 0.24
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 1.5 + Math.random() * 1.4,
          colorIdx: i % 3,
          pulse: 0,
        }
      })
      packets = []
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initNetwork()
    }

    let palette: Palette =
      document.documentElement.getAttribute('data-theme') === 'light'
        ? LIGHT_PALETTE
        : DARK_PALETTE

    const updateTheme = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      palette = isLight ? LIGHT_PALETTE : DARK_PALETTE
    }

    const themeObserver = new MutationObserver(updateTheme)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    let mouseX = -9999
    let mouseY = -9999
    let mouseActive = false
    let scrollOffset = window.scrollY * 0.08
    let targetScrollOffset = scrollOffset

    const onMouseMove = (e: MouseEvent) => {
      if (!isFinePointer) return
      mouseX = e.clientX
      mouseY = e.clientY
      mouseActive = true
    }

    const onMouseLeave = () => {
      mouseActive = false
    }

    const onScroll = () => {
      targetScrollOffset = window.scrollY * 0.08
    }

    resize()
    window.addEventListener('resize', resize)
    if (isFinePointer) {
      document.addEventListener('mousemove', onMouseMove, { passive: true })
      document.addEventListener('mouseleave', onMouseLeave)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const drawDotGrid = (yShift: number) => {
      const spacing = 44
      const offsetY = ((-yShift % spacing) + spacing) % spacing
      ctx.fillStyle = palette.dotGrid
      for (let x = spacing * 0.5; x < width; x += spacing) {
        for (let y = offsetY; y < height; y += spacing) {
          ctx.fillRect(x, y, 1.2, 1.2)
        }
      }
    }

    const spawnPacket = (maxPackets: number, linkDist: number) => {
      if (packets.length >= maxPackets || nodes.length < 2) return
      const linkDistSq = linkDist * linkDist
      // Try a few random pairs to find an active edge
      for (let attempt = 0; attempt < 8; attempt++) {
        const from = Math.floor(Math.random() * nodes.length)
        const to = Math.floor(Math.random() * nodes.length)
        if (from === to) continue
        const dx = nodes[to].x - nodes[from].x
        const dy = nodes[to].y - nodes[from].y
        if (dx * dx + dy * dy <= linkDistSq) {
          packets.push({
            from,
            to,
            progress: 0,
            speed: 0.011 + Math.random() * 0.012,
            colorIdx: nodes[from].colorIdx,
          })
          return
        }
      }
    }

    let rafId = 0
    let isPaused = false
    let frameCount = 0

    const renderFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height)

      scrollOffset += (targetScrollOffset - scrollOffset) * 0.08
      drawDotGrid(scrollOffset)

      const linkDist = getLinkDist()
      const linkDistSq = linkDist * linkDist
      const pointerDist = 185
      const pointerDistSq = pointerDist * pointerDist

      // Soft cursor radial glow
      if (mouseActive && isFinePointer) {
        const grad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, pointerDist)
        grad.addColorStop(0, `rgba(${palette.pointerRgb}, 0.08)`)
        grad.addColorStop(1, `rgba(${palette.pointerRgb}, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(mouseX, mouseY, pointerDist, 0, Math.PI * 2)
        ctx.fill()
      }

      // Update nodes
      if (animate) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          n.x += n.vx
          n.y += n.vy

          if (n.x < -20) n.x = width + 20
          else if (n.x > width + 20) n.x = -20
          if (n.y < -20) n.y = height + 20
          else if (n.y > height + 20) n.y = -20

          if (mouseActive && isFinePointer) {
            const dx = mouseX - n.x
            const dy = mouseY - n.y
            const dSq = dx * dx + dy * dy
            if (dSq > 1600 && dSq < pointerDistSq) {
              n.x += dx * 0.0022
              n.y += dy * 0.0022
            }
          }

          if (n.pulse > 0) {
            n.pulse = Math.max(0, n.pulse - 0.025)
          }
        }
      }

      // Draw edges between nearby nodes
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dSq = dx * dx + dy * dy
          if (dSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkDist) * palette.edgeMaxAlpha
            ctx.strokeStyle = `rgba(${palette.edgeRgb}, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Faint live links to cursor
        if (mouseActive && isFinePointer) {
          const dx = mouseX - a.x
          const dy = mouseY - a.y
          const dSq = dx * dx + dy * dy
          if (dSq < pointerDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / pointerDist) * (palette.edgeMaxAlpha * 1.45)
            ctx.strokeStyle = `rgba(${palette.pointerRgb}, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouseX, mouseY)
            ctx.stroke()
          }
        }
      }

      // Update & draw traveling event packets
      if (animate) {
        frameCount++
        const maxPackets = width < 768 ? 7 : 14
        if (frameCount % 14 === 0) {
          spawnPacket(maxPackets, linkDist)
        }

        for (let i = packets.length - 1; i >= 0; i--) {
          const pkt = packets[i]
          const a = nodes[pkt.from]
          const b = nodes[pkt.to]
          if (!a || !b) {
            packets.splice(i, 1)
            continue
          }

          const dx = b.x - a.x
          const dy = b.y - a.y
          if (dx * dx + dy * dy > linkDistSq * 1.35) {
            packets.splice(i, 1)
            continue
          }

          pkt.progress += pkt.speed
          if (pkt.progress >= 1) {
            b.pulse = 1
            packets.splice(i, 1)
            continue
          }

          const px = a.x + dx * pkt.progress
          const py = a.y + dy * pkt.progress
          const rgb = palette.nodeColors[pkt.colorIdx]

          ctx.fillStyle = `rgba(${rgb}, ${palette.packetAlpha})`
          ctx.beginPath()
          ctx.arc(px, py, 2.1, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = `rgba(${rgb}, 0.22)`
          ctx.beginPath()
          ctx.arc(px, py, 5.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Draw nodes + arrival pulse rings
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const rgb = palette.nodeColors[n.colorIdx]

        if (n.pulse > 0) {
          const ringRadius = n.radius + (1 - n.pulse) * 11
          ctx.strokeStyle = `rgba(${rgb}, ${(n.pulse * 0.42).toFixed(3)})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(n.x, n.y, ringRadius, 0, Math.PI * 2)
          ctx.stroke()
        }

        ctx.fillStyle = `rgba(${rgb}, ${palette.nodeAlpha})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    if (prefersReducedMotion) {
      renderFrame(false)
    } else {
      const tick = () => {
        if (isPaused) return
        renderFrame(true)
        rafId = requestAnimationFrame(tick)
      }

      const onVisibilityChange = () => {
        if (document.visibilityState === 'hidden') {
          isPaused = true
          cancelAnimationFrame(rafId)
        } else if (isPaused) {
          isPaused = false
          tick()
        }
      }

      document.addEventListener('visibilitychange', onVisibilityChange)
      tick()

      return () => {
        cancelAnimationFrame(rafId)
        themeObserver.disconnect()
        document.removeEventListener('visibilitychange', onVisibilityChange)
        window.removeEventListener('resize', resize)
        if (isFinePointer) {
          document.removeEventListener('mousemove', onMouseMove)
          document.removeEventListener('mouseleave', onMouseLeave)
        }
        window.removeEventListener('scroll', onScroll)
      }
    }

    return () => {
      themeObserver.disconnect()
      window.removeEventListener('resize', resize)
      if (isFinePointer) {
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseleave', onMouseLeave)
      }
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      id="bg-canvas"
      aria-hidden
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
