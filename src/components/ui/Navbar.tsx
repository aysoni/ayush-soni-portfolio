'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { personal } from '@/lib/data'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

const mainLinks = [
  { href: '/#hero', id: 'hero', label: 'Home' },
  { href: '/#about', id: 'about', label: 'About' },
  { href: '/#experience', id: 'experience', label: 'Experience' },
  { href: '/#skills', id: 'skills', label: 'Skills' },
  { href: '/#projects', id: 'projects', label: 'Projects' },
  { href: '/blog/', id: 'blog', label: 'Blog' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState<string>('hero')
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    let rafId = 0

    const update = () => {
      rafId = 0
      const y = window.scrollY
      const isScrolled = y > 24
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled))
      if (progressRef.current) {
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
        progressRef.current.style.transform = `scaleX(${progress})`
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
  }, [pathname])

  useEffect(() => {
    if (pathname?.startsWith('/blog')) {
      setActiveSection('blog')
      return
    }

    const sectionIds = ['hero', 'about', 'experience', 'skills', 'projects', 'writing', 'contact']

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            setActiveSection(id === 'writing' ? 'blog' : id)
          }
        })
      },
      {
        root: null,
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  const toggleMenu = () => setOpen((prev) => !prev)
  const closeMenu = () => setOpen(false)

  return (
    <>
      {/* Mobile Menu */}
      <div className={`mob-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        {mainLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={activeSection === l.id ? 'active' : ''}
            onClick={closeMenu}
          >
            {l.label}
          </Link>
        ))}

        <Link
          href="/#contact"
          className={activeSection === 'contact' ? 'active' : ''}
          onClick={closeMenu}
        >
          Contact
        </Link>
      </div>

      {/* Navbar */}
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div
          ref={progressRef}
          className="nav-progress"
          aria-hidden="true"
          style={{ width: '100%', transform: 'scaleX(0)' }}
        />
        {/* Logo */}
        <Link href="/" className="nav-logo">
          <span className="king-crown" aria-hidden="true">
            &lt;/&gt;
          </span>
          &nbsp;{personal.navLogo}
          <span style={{ color: 'var(--muted)' }}>.dev</span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          {mainLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={activeSection === l.id ? 'active' : ''}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#contact"
              className={`nav-cta ${activeSection === 'contact' ? 'active' : ''}`}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="nav-end">
          <ThemeToggle />

          {/* Hamburger */}
          <button
            type="button"
            className={`hamburger ${open ? 'active' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </>
  )
}
