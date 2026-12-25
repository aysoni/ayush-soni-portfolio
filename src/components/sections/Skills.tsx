'use client'

import { useState } from 'react'
import { m } from 'framer-motion'
import { skillCapabilities, type SkillItem } from '@/lib/data'
import { cardVariant, fadeInUp, staggerContainer } from '@/lib/motion'
import { Icon } from '@/components/ui/Icon'

function SkillCard({ skill, landed }: { skill: SkillItem; landed: boolean }) {
  return (
    <m.div variants={cardVariant} className="skill-card">
      <div className="skill-hdr">
        <div className="skill-name-row">
          <Icon name={skill.icon} className="skill-icon" />
          <span className="skill-name">{skill.name}</span>
        </div>
        <span
          className="skill-pct"
          style={{
            fontSize: '0.7rem',
            color:
              skill.tier === 'Production'
                ? 'var(--jade)'
                : skill.tier === 'AI-Augmented'
                  ? 'var(--indigo)'
                  : 'var(--gold)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {skill.tier}
        </span>
      </div>

      <div className="balls-row">
        {Array.from({ length: skill.total }).map((_, i) => (
          <div
            key={i}
            className={`ball${
              i >= skill.filled
                ? ' empty'
                : skill.tier === 'Production'
                  ? ' ball--prod'
                  : skill.tier === 'AI-Augmented'
                    ? ' ball--ai'
                    : ' ball--working'
            }${landed ? ' landed' : ''}`}
            style={{
              transitionDelay: landed ? `${i * 65 + 150}ms` : undefined,
            }}
          />
        ))}
      </div>

      <div className="skill-tools-wrap">
        {skill.tools.map((tool) => (
          <span key={tool} className="skill-tool-pill">
            {tool}
          </span>
        ))}
      </div>
    </m.div>
  )
}

function SkillTierBlock({ group }: { group: (typeof skillCapabilities)[number] }) {
  const [landed, setLanded] = useState(false)

  return (
    <div className="skill-tier-block">
      <m.div
        className="skill-tier-header"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div
          className={`skill-tier-badge ${
            group.tier === 'Working Knowledge'
              ? 'working'
              : group.tier === 'AI-Augmented & Practices'
                ? 'ai'
                : ''
          }`}
        >
          <Icon
            name={
              group.tier === 'Production Experience'
                ? 'shield-alt'
                : group.tier === 'AI-Augmented & Practices'
                  ? 'robot'
                  : 'tools'
            }
          />{' '}
          {group.tier}
        </div>
        <p className="skill-tier-desc">{group.description}</p>
      </m.div>

      <m.div
        className="skills-grid"
        variants={staggerContainer(0.08, 0.04)}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setLanded(true)}
        viewport={{ once: true, amount: 0.15 }}
      >
        {group.skills.map((s) => (
          <SkillCard key={s.name} skill={s} landed={landed} />
        ))}
      </m.div>
    </div>
  )
}

export function Skills() {
  const [selectedTier, setSelectedTier] = useState<string>('All')
  const filterOptions = ['All', ...skillCapabilities.map((g) => g.tier)]
  const visibleGroups =
    selectedTier === 'All'
      ? skillCapabilities
      : skillCapabilities.filter((g) => g.tier === selectedTier)

  return (
    <section className="skills-section" id="skills">
      <div className="sl">03 — Expertise</div>
      <div className="skills-header-row">
        <div className="st" style={{ marginBottom: 0 }}>
          Technical <span>Skills</span>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          {filterOptions.map((tier) => (
            <button
              key={tier}
              type="button"
              role="tab"
              aria-selected={selectedTier === tier}
              className={`skills-filter-pill ${selectedTier === tier ? 'active' : ''}`}
              onClick={() => setSelectedTier(tier)}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {visibleGroups.map((group) => (
        <SkillTierBlock key={group.tier} group={group} />
      ))}
    </section>
  )
}
