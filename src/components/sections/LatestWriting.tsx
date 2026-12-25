'use client'

import Link from 'next/link'
import { m } from 'framer-motion'
import { blogPosts } from '@/lib/data'
import { cardVariant, staggerContainer } from '@/lib/motion'
import { Icon } from '@/components/ui/Icon'

export function LatestWriting() {
  return (
    <section className="writing-section" id="writing">
      <div className="sl">05 — Writing</div>
      <div className="writing-header-row">
        <div className="st" style={{ marginBottom: 0 }}>
          Latest <span>Articles</span>
        </div>
        <Link href="/blog/" className="writing-all-link">
          View all posts <Icon name="arrow-right" />
        </Link>
      </div>

      <m.div
        className="writing-grid"
        variants={staggerContainer(0.12, 0.04)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {blogPosts.map((post) => (
          <m.div key={post.slug} variants={cardVariant}>
            <Link href={`/blog/${post.slug}/`} className="writing-card">
              <div className="writing-tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="blog-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="writing-title">{post.title}</h3>
              <p className="writing-excerpt">{post.excerpt}</p>
              <div className="writing-meta">
                <span>{post.date}</span>
                <span className="writing-meta-right">
                  {post.readTime} <span className="writing-arrow">→</span>
                </span>
              </div>
            </Link>
          </m.div>
        ))}
      </m.div>
    </section>
  )
}
