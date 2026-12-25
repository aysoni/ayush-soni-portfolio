'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { m } from 'framer-motion'
import {
  personal,
  aboutParagraphs,
  aboutTags,
  education,
  type RichTextSegment,
} from '@/lib/data'
import { cardVariant, fadeInUp, staggerContainer } from '@/lib/motion'
import { Icon } from '@/components/ui/Icon'

function renderSegments(segments: RichTextSegment[]) {
  return segments.map((seg, i) => {
    if (seg.tone === 'strong') return <strong key={i}>{seg.text}</strong>
    if (seg.tone === 'highlight') {
      return (
        <span key={i} className="highlight">
          {seg.text}
        </span>
      )
    }
    return seg.text
  })
}

/* ── Theme-aware developer illustration (loads only the active image) ── */
function DevAvatar() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isLight = mounted && resolvedTheme === 'light'

  return (
    <div className="about-avatar-art">
      <img
        src={isLight ? '/developer-coding-light.webp' : '/developer-coding.webp'}
        alt="Developer coding at his computer"
        width={800}
        height={isLight ? 790 : 603}
        loading="lazy"
        decoding="async"
        className={`dev-image ${isLight ? 'dev-image-light' : 'dev-image-dark'}`}
      />
    </div>
  )
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="sl">01 — About</div>

      <div className="st">
        Who I <span>Am</span>
      </div>

      <m.div
        className="about-grid"
        variants={staggerContainer(0.12, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* ── Left profile card ── */}
        <m.div variants={cardVariant}>
          <div className="about-card">
            <div className="about-avatar">
              <DevAvatar />
            </div>

            <div className="about-info">
              <div className="info-row">
                <Icon name="map-marker-alt" className="info-icon" />
                <span>{personal.location}</span>
              </div>

              <div className="info-row">
                <Icon name="building" className="info-icon" />
                <span>Virtusa</span>
              </div>

              <div className="info-row">
                <Icon name="graduation-cap" className="info-icon" />
                <span>
                  {education.degree} — CGPA {education.cgpa}
                </span>
              </div>

              <div className="info-row">
                <Icon name="university" className="info-icon" />
                <span>{education.university}</span>
              </div>

              <div className="info-row">
                <Icon name="envelope" className="info-icon" />
                <span>{personal.email}</span>
              </div>

              <div className="info-row">
                <Icon name="phone" className="info-icon" />
                <span>{personal.phone}</span>
              </div>
            </div>
          </div>
        </m.div>

        {/* ── Right about text ── */}
        <m.div className="about-text" variants={fadeInUp}>
          {aboutParagraphs.map((segments, i) => (
            <p key={i}>{renderSegments(segments)}</p>
          ))}

          <div className="about-tags">
            {aboutTags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </m.div>
      </m.div>
    </section>
  )
}
