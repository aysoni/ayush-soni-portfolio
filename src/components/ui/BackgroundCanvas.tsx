'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function BackgroundCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    // Check for reduced motion, touch-only device, or low-power hardware
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouchOnly = window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches
    const isLowPower = typeof navigator !== 'undefined' && 'hardwareConcurrency' in navigator && (navigator.hardwareConcurrency as number) <= 2

    if (prefersReducedMotion || isTouchOnly || isLowPower) {
      return
    }

    setShouldRender(true)
  }, [])

  useEffect(() => {
    if (!shouldRender) return

    const canvas = ref.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      68,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 34

    const N = 2600
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(N * 3)
    const col = new Float32Array(N * 3)
    const colorBuckets = new Uint8Array(N)
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 140
      pos[i * 3 + 1] = (Math.random() - 0.5) * 140
      pos[i * 3 + 2] = (Math.random() - 0.5) * 90
      const t = Math.random()
      colorBuckets[i] = t < 0.45 ? 0 : t < 0.75 ? 1 : 2
    }

    const getPalette = (isLight: boolean) =>
      isLight
        ? {
            particles: [
              [0.72, 0.53, 0.04], // #b8860b warm amber
              [0.02, 0.59, 0.41], // #059669 emerald
              [0.55, 0.44, 0.28], // #8b6f47 bronze
            ],
            particleOpacity: 0.42,
            wireframes: [0xb8860b, 0x059669, 0xb8860b, 0x059669, 0x8b6f47],
            wireframeOpacity: 0.14,
          }
        : {
            particles: [
              [0.22, 0.74, 0.97], // #38bdf8 cyber sky
              [0.20, 0.83, 0.60], // #34d399 emerald
              [0.51, 0.55, 0.97], // #818cf8 indigo
            ],
            particleOpacity: 0.6,
            wireframes: [0x38bdf8, 0x34d399, 0x38bdf8, 0x34d399, 0x818cf8],
            wireframeOpacity: 0.1,
          }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const colorAttr = new THREE.BufferAttribute(col, 3)
    geo.setAttribute('color', colorAttr)
    const ptsMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
    })
    const pts = new THREE.Points(geo, ptsMat)
    scene.add(pts)

    function wire(
      g: THREE.BufferGeometry,
      x: number,
      y: number,
      z: number,
      c: number,
      op?: number
    ) {
      const e = new THREE.EdgesGeometry(g)
      const l = new THREE.LineSegments(
        e,
        new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: op ?? 0.1 })
      )
      l.position.set(x, y, z)
      scene.add(l)
      return l
    }

    const shapes = [
      wire(new THREE.IcosahedronGeometry(7, 0), -24, 10, -12, 0x38bdf8, 0.08),
      wire(new THREE.OctahedronGeometry(5, 0), 22, -9, -6, 0x34d399, 0.1),
      wire(new THREE.TetrahedronGeometry(6, 0), 10, -18, -10, 0x38bdf8, 0.09),
      wire(new THREE.OctahedronGeometry(3.5, 0), -18, -12, -14, 0x34d399, 0.1),
      wire(new THREE.IcosahedronGeometry(4, 0), 26, 14, -9, 0x818cf8, 0.09),
    ]

    const applyThemePalette = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      const palette = getPalette(isLight)
      for (let i = 0; i < N; i++) {
        const rgb = palette.particles[colorBuckets[i]]
        col[i * 3] = rgb[0]
        col[i * 3 + 1] = rgb[1]
        col[i * 3 + 2] = rgb[2]
      }
      colorAttr.needsUpdate = true
      ptsMat.opacity = palette.particleOpacity
      shapes.forEach((shape, idx) => {
        const mat = shape.material as THREE.LineBasicMaterial
        mat.color.setHex(palette.wireframes[idx])
        mat.opacity = palette.wireframeOpacity
      })
    }

    applyThemePalette()
    const themeObserver = new MutationObserver(applyThemePalette)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    let mx = 0
    let my = 0
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', onResize)

    const clk = new THREE.Clock()
    let rafId = 0
    let isPaused = false

    function anim() {
      if (isPaused) return
      rafId = requestAnimationFrame(anim)
      const t = clk.getElapsedTime()
      pts.rotation.y = t * 0.016
      pts.rotation.x = t * 0.004
      camera.position.x += (mx * 3 - camera.position.x) * 0.028
      camera.position.y += (-my * 3 - camera.position.y) * 0.028
      shapes.forEach((s, i) => {
        s.rotation.x = t * (0.11 + i * 0.06)
        s.rotation.y = t * (0.08 + i * 0.04)
      })
      renderer.render(scene, camera)
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        isPaused = true
        cancelAnimationFrame(rafId)
      } else {
        if (isPaused) {
          isPaused = false
          clk.start() // reset delta
          anim()
        }
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    anim()

    return () => {
      cancelAnimationFrame(rafId)
      themeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      document.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      pts.geometry.dispose()
      ;(pts.material as THREE.Material).dispose()
      shapes.forEach((s) => {
        s.geometry.dispose()
        ;(s.material as THREE.Material).dispose()
      })
      renderer.dispose()
    }
  }, [shouldRender])

  if (!shouldRender) {
    return null
  }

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
