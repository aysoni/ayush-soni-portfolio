'use client'

import { useRef } from 'react'
import { m, useScroll, useSpring } from 'framer-motion'
import { experience, certifications, type RichTextSegment } from '@/lib/data'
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

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 45%'],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  })

  return (
    <section className="experience" id="experience">
      <div className="sl">02 — Career</div>
      <div className="st">
        Work <span>Experience</span>
      </div>

      <div ref={timelineRef} className="timeline">
        <div className="timeline-track" aria-hidden="true" />

        <m.div
          className="timeline-beam"
          aria-hidden="true"
          style={{
            scaleY,
            height: '100%',
          }}
        />

        <m.div
          variants={staggerContainer(0.18, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experience.map((exp) => {
            const isCurrent = exp.period.toLowerCase().includes('present')
            return (
              <m.div
                key={exp.role + exp.period}
                className="exp-item"
                variants={cardVariant}
              >
                <div className={`exp-dot ${isCurrent ? 'exp-dot--active' : ''}`} />
                <div className="exp-meta">
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-location">
                    <Icon name="map-marker-alt" className="exp-location-icon" /> {exp.location}
                  </span>
                  <span className={`exp-period ${isCurrent ? 'exp-period--active' : ''}`}>
                    {exp.period}
                  </span>
                </div>
                <div className="exp-role">{exp.role}</div>
                <ul className="exp-bullets">
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{renderSegments(b)}</li>
                  ))}
                </ul>

                {exp.projects && exp.projects.length > 0 && (
                  <div className="exp-projects">
                    {exp.projects.map((proj) => (
                      <div key={proj.name} className="exp-project">
                        <div className="exp-project-header">
                          <span className="exp-project-client">{proj.client}</span>
                          <span className="exp-project-name">{proj.name}</span>
                        </div>
                        <p className="exp-project-desc">{proj.desc}</p>
                        <div className="exp-project-tech">
                          {proj.tech.map((t) => (
                            <span key={t} className="exp-project-tech-tag">
                              {t}
                            </span>
                          ))}
                        </div>
                        <ul className="exp-project-metrics">
                          {proj.metrics.map((mItem, k) => (
                            <li key={k}>{mItem}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </m.div>
            )
          })}
        </m.div>
      </div>

      <div className="sl" style={{ marginTop: 64 }}>
        Certifications
      </div>
      <m.div
        className="cert-grid"
        variants={staggerContainer(0.12, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {certifications.map((c) => (
          <m.div key={c.name} className="cert-card" variants={fadeInUp}>
            <div className="cert-icon">
              <Icon name={c.iconName} />
            </div>
            <div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-org">{c.issuer}</div>
            </div>
          </m.div>
        ))}
      </m.div>
    </section>
  )
}
