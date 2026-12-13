'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { personal, typedPhrases, heroStats } from '@/lib/data'
import { fadeInUp, staggerContainer } from '@/lib/motion'

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [activeTab, setActiveTab] = useState<'telemetry' | 'stack'>('telemetry')

  useEffect(() => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  // Accessibility: immediately show the first phrase
  if (prefersReducedMotion) {
    setDisplayedText(typedPhrases[0])
    return
  }

  const currentPhrase = typedPhrases[phraseIndex]

  // Timing
  const typingSpeed = 110
  const deletingSpeed = 75
  const pauseAfterTyping = 2200
  const pauseAfterDeleting = 500

  // ── Phrase completely typed ──
  if (!isDeleting && displayedText === currentPhrase) {
    const timer = setTimeout(() => {
      setIsDeleting(true)
    }, pauseAfterTyping)

    return () => clearTimeout(timer)
  }

  // ── Phrase completely deleted ──
  if (isDeleting && displayedText === '') {
    const timer = setTimeout(() => {
      setIsDeleting(false)
      setPhraseIndex(
        (prev) => (prev + 1) % typedPhrases.length
      )
    }, pauseAfterDeleting)

    return () => clearTimeout(timer)
  }

  // ── Type / delete one character ──
  const timer = setTimeout(() => {
    if (isDeleting) {
      setDisplayedText(
        currentPhrase.slice(
          0,
          displayedText.length - 1
        )
      )
    } else {
      setDisplayedText(
        currentPhrase.slice(
          0,
          displayedText.length + 1
        )
      )
    }
  }, isDeleting ? deletingSpeed : typingSpeed)

  return () => clearTimeout(timer)
}, [displayedText, isDeleting, phraseIndex])

  const downloadCv = async () => {
    const d = new Date()
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const filename = `${personal.resumeFileBase}_${y}-${m}-${day}.pdf`

    try {
      const res = await fetch(personal.resumePublicPath)

      if (!res.ok) {
        throw new Error('Resume not found')
      }

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.rel = 'noopener'

      document.body.appendChild(a)
      a.click()
      a.remove()

      URL.revokeObjectURL(url)
    } catch {
      window.open(
        `mailto:${personal.email}?subject=Resume%20Request`,
        '_blank'
      )
    }
  }

  const [firstName, ...restName] = personal.name.split(' ')

  return (
    <section className="hero" id="hero">
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          variants={staggerContainer(0.12, 0.05)}
          initial="hidden"
          animate="visible"
        >
          {/* 1. Eyebrow */}
          <motion.div
            variants={fadeInUp}
            className="hero-eyebrow"
          >
            <span className="status-indicator" aria-hidden="true">
              <span className="status-dot" />
              <span className="status-pulse" />
            </span>
            Open to new opportunities
          </motion.div>

          {/* 2. Name */}
          <motion.h1
            variants={fadeInUp}
            className="hero-name"
          >
            {firstName}
            <br />
            {restName.join(' ')}
          </motion.h1>

          {/* 3. Role / Typewriter */}
          <motion.div
            variants={fadeInUp}
            className="hero-role-wrap"
          >
            <span className="role-label">
              I AM A
            </span>

            <span
              className="role-text"
              id="typed-text"
            >
              {displayedText}
              <span
                className="typed-cursor"
                aria-hidden="true"
              >
                |
              </span>
            </span>
          </motion.div>

          {/* 4. Location & Contact Details */}
          <motion.div
            variants={fadeInUp}
            className="hero-location"
          >
            <span>
              <i className="fas fa-map-marker-alt" />
              {personal.location}
            </span>

            <span className="hero-loc-sep" aria-hidden="true">
              |
            </span>

            <a
              href={`tel:${personal.phone.replace(/\s/g, '')}`}
              className="hero-loc-link"
            >
              <i className="fas fa-phone" />
              {personal.phone}
            </a>

            <span className="hero-loc-sep" aria-hidden="true">
              |
            </span>

            <a
              href={`mailto:${personal.email}`}
              className="hero-loc-link"
            >
              <i className="fas fa-envelope" />
              {personal.email}
            </a>
          </motion.div>

          {/* 5. Description & Actions */}
          <motion.p
            variants={fadeInUp}
            className="hero-desc"
            dangerouslySetInnerHTML={{
              __html: `<strong>${personal.role}</strong> — ${personal.tagline}`,
            }}
          />

          <motion.div
            variants={fadeInUp}
            className="hero-actions"
          >
            <button
              type="button"
              className="btn-g"
              id="dl-cv"
              onClick={downloadCv}
            >
              <i className="fas fa-download" />
              Download CV
            </button>

            <Link
              href="#projects"
              className="btn-o"
            >
              <i className="fas fa-code-branch" />
              View Projects
            </Link>

            <div className="hero-social-links">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <i className="fab fa-github" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin-in" />
              </a>
            </div>
          </motion.div>

          {/* 6. Stats Grid */}
          <motion.div
            variants={fadeInUp}
            className="hero-stats"
          >
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="stat"
              >
                <div className="stat-num">
                  {s.value}
                </div>

                <div className="stat-label">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Backend Telemetry & Architecture Snapshot */}
        <motion.aside
          className="hero-terminal"
          aria-label="Backend engineering profile snapshot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="ht-header">
            <div className="ht-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="ht-title">ayush@backend-prod:~</span>
            <span className="ht-badge">
              <span className="ht-badge-dot" aria-hidden="true" />
              ONLINE
            </span>
          </div>

          <div className="ht-tabs" role="tablist" aria-label="Profile snapshot view">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'telemetry'}
              className={`ht-tab ${activeTab === 'telemetry' ? 'active' : ''}`}
              onClick={() => setActiveTab('telemetry')}
            >
              metrics.json
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stack'}
              className={`ht-tab ${activeTab === 'stack' ? 'active' : ''}`}
              onClick={() => setActiveTab('stack')}
            >
              service.yml
            </button>
          </div>

          <div className="ht-body">
            {activeTab === 'telemetry' ? (
              <div className="ht-panel" role="tabpanel">
                <div className="ht-kv-grid">
                  <div className="ht-kv">
                    <span className="ht-k">API LATENCY</span>
                    <span className="ht-v ht-v--jade">-30% p95</span>
                  </div>
                  <div className="ht-kv">
                    <span className="ht-k">SQL THROUGHPUT</span>
                    <span className="ht-v ht-v--accent">+35% faster</span>
                  </div>
                  <div className="ht-kv">
                    <span className="ht-k">REPORTING</span>
                    <span className="ht-v ht-v--accent">-40% time</span>
                  </div>
                  <div className="ht-kv">
                    <span className="ht-k">BPM AUTOMATION</span>
                    <span className="ht-v ht-v--jade">-50% manual</span>
                  </div>
                </div>

                <div className="ht-divider" />

                <div className="ht-log-lines">
                  <div className="ht-line">
                    <span className="ht-prompt">$</span>
                    <span>current_role: </span>
                    <strong>Engineer @ Virtusa</strong>
                  </div>
                  <div className="ht-line">
                    <span className="ht-prompt">$</span>
                    <span>focus: </span>
                    <span>Spring Boot · Kafka · Camunda BPM</span>
                  </div>
                  <div className="ht-line">
                    <span className="ht-prompt">$</span>
                    <span>security: </span>
                    <span>OAuth2 · JWT · RBAC · Audit</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="ht-panel" role="tabpanel">
                <pre className="ht-code">
{`service:
  engineer: "${personal.name}"
  location: "${personal.location}"
  runtime:  ["Java 11", "Spring Boot"]
  messaging:
    broker: "Apache Kafka"
    workflow: "Camunda BPM 2.0"
  storage:
    primary: ["Oracle SQL", "PostgreSQL"]
    cache:   "Redis"
  ai_tooling: ["Claude", "Amazon Q"]`}
                </pre>
              </div>
            )}
          </div>

          <div className="ht-footer">
            <span className="ht-foot-note">
              <i className="fas fa-shield-alt" /> SLA &amp; Production Systems
            </span>
            <Link href="/blog/" className="ht-foot-link">
              Read engineering notes →
            </Link>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}