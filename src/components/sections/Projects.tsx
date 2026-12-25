'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { projects } from '@/lib/data'
import { ProjectDiagram } from '@/components/ui/ProjectDiagram'
import { cardVariant, staggerContainer } from '@/lib/motion'
import { Icon } from '@/components/ui/Icon'

type ProjectItem = (typeof projects)[0]

function ProjectCard({
  project,
  onInspect,
}: {
  project: ProjectItem
  onInspect: (project: ProjectItem, trigger: HTMLButtonElement | null) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['3deg', '-3deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-3deg', '3deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const rect = cardRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.div
      ref={cardRef}
      variants={cardVariant}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="proj-card"
    >
      <div className="proj-card-glow" aria-hidden="true" />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="proj-icon">
          <Icon name={project.iconName} />
        </div>
        <div className="proj-meta">
          <span className="proj-num">{project.num}</span> · {project.client}
        </div>
      </div>

      <div className="proj-title">{project.name}</div>

      <div className="proj-desc">{project.desc}</div>

      <ProjectDiagram type={project.diagramType} />

      <div className="proj-tech">
        {project.tech.map((t) => (
          <span key={t} className="tc">
            {t}
          </span>
        ))}
      </div>

      <div className="proj-metrics">
        {project.metrics.map((metric, j) => (
          <div key={j} className="proj-metric">
            {metric}
          </div>
        ))}
      </div>

      <div className="proj-actions">
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="proj-btn proj-btn-primary"
        >
          <Icon name="github" /> GitHub Repo
        </a>
        <button
          ref={triggerRef}
          type="button"
          className="proj-btn proj-btn-outline"
          onClick={() => onInspect(project, triggerRef.current)}
        >
          <Icon name="expand-alt" /> Inspect Architecture
        </button>
      </div>
    </m.div>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  const openModal = (project: ProjectItem, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger
    setSelectedProject(project)
  }

  useEffect(() => {
    if (!selectedProject) return

    const triggerEl = lastTriggerRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerEl?.focus()
    }
  }, [selectedProject])

  return (
    <section className="projects-section" id="projects">
      <div className="sl">04 — Work</div>
      <div className="st">
        Featured <span>Projects</span>
      </div>

      <m.div
        className="projects-grid"
        variants={staggerContainer(0.15, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {projects.map((p) => (
          <ProjectCard key={p.num} project={p} onInspect={openModal} />
        ))}
      </m.div>

      <AnimatePresence>
        {selectedProject && (
          <m.div
            className="proj-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="proj-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <m.div
              ref={modalRef}
              className="proj-modal"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="proj-modal-header">
                <div>
                  <div className="proj-meta">
                    {selectedProject.num} · {selectedProject.client} · Architecture Spec
                  </div>
                  <h3 id="proj-modal-title" className="proj-modal-title">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="proj-modal-close"
                  aria-label="Close architecture view"
                  onClick={() => setSelectedProject(null)}
                >
                  ✕
                </button>
              </div>

              <p className="proj-modal-desc">{selectedProject.desc}</p>

              <div className="proj-modal-diagram">
                <ProjectDiagram type={selectedProject.diagramType} expanded />
              </div>

              <div className="proj-tech">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="tc">
                    {t}
                  </span>
                ))}
              </div>

              <div className="proj-metrics">
                {selectedProject.metrics.map((metric, idx) => (
                  <div key={idx} className="proj-metric">
                    {metric}
                  </div>
                ))}
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
