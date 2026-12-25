import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { blogPosts } from '@/lib/data'
import { CodeBlock } from '@/components/ui/CodeBlock'
import '@/styles/blog.css'

const BLOG_CONTENT_DIR = path.join(process.cwd(), 'src', 'content', 'blog')

function loadArticleMarkdown(slug: string): string {
  const filePath = path.join(BLOG_CONTENT_DIR, `${slug}.md`)
  if (!fs.existsSync(filePath)) return ''
  return fs.readFileSync(filePath, 'utf8')
}

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: `${post.title} — Ayush Soni`,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.isoDate,
      tags: post.tags,
    },
  }
}

function formatInline(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="blog-inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function renderMarkdownBlocks(markdown: string): ReactNode[] {
  const lines = markdown.trim().split('\n')
  const nodes: ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const trimmed = lines[i].trim()

    if (!trimmed) {
      i++
      continue
    }

    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      i++
      nodes.push(<CodeBlock key={`code-${i}`} language={lang} code={codeLines.join('\n')} />)
      continue
    }

    if (trimmed.startsWith('## ')) {
      nodes.push(<h2 key={`h2-${i}`}>{formatInline(trimmed.slice(3))}</h2>)
      i++
      continue
    }
    if (trimmed.startsWith('### ')) {
      nodes.push(<h3 key={`h3-${i}`}>{formatInline(trimmed.slice(4))}</h3>)
      i++
      continue
    }

    if (trimmed.startsWith('|')) {
      const tableLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim())
        i++
      }
      const parseRow = (row: string) =>
        row
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim())

      const dataRows = tableLines.filter((row) => !/^\|[\s\-:|]+\|$/.test(row))
      const [headerRow, ...bodyRows] = dataRows

      if (headerRow) {
        nodes.push(
          <div key={`table-${i}`} className="blog-table-wrap">
            <table className="blog-table">
              <thead>
                <tr>
                  {parseRow(headerRow).map((cell, cIdx) => (
                    <th key={cIdx}>{formatInline(cell)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {parseRow(row).map((cell, cIdx) => (
                      <td key={cIdx}>{formatInline(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
      continue
    }

    if (trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed)) {
      const isOrdered = /^\d+\.\s/.test(trimmed)
      const items: string[] = []
      while (
        i < lines.length &&
        (isOrdered ? /^\d+\.\s/.test(lines[i].trim()) : lines[i].trim().startsWith('- '))
      ) {
        items.push(lines[i].trim().replace(isOrdered ? /^\d+\.\s+/ : /^-\s+/, ''))
        i++
      }
      const ListTag = isOrdered ? 'ol' : 'ul'
      nodes.push(
        <ListTag key={`list-${i}`}>
          {items.map((item, idx) => (
            <li key={idx}>{formatInline(item)}</li>
          ))}
        </ListTag>
      )
      continue
    }

    const paraLines: string[] = [trimmed]
    i++
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('## ') &&
      !lines[i].trim().startsWith('### ') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('- ') &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    nodes.push(<p key={`p-${i}`}>{formatInline(paraLines.join(' '))}</p>)
  }

  return nodes
}

export default function BlogPost({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const content = loadArticleMarkdown(post.slug)

  return (
    <article className="blog-post">
      <Link href="/blog/" className="blog-back-link">
        ← Back to Blog
      </Link>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {post.tags.map((tag) => (
          <span key={tag} className="blog-tag">
            {tag}
          </span>
        ))}
      </div>

      <h1
        style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          color: 'var(--text)',
          lineHeight: 1.2,
          marginBottom: '1rem',
        }}
      >
        {post.title}
      </h1>

      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          fontFamily: 'var(--mono)',
          fontSize: '0.82rem',
          color: 'var(--muted)',
          marginBottom: '3rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <time dateTime={post.isoDate}>{post.date}</time>
        <span>{post.readTime}</span>
      </div>

      <blockquote
        style={{
          fontSize: '1.08rem',
          color: 'var(--text2)',
          lineHeight: 1.8,
          marginBottom: '2.5rem',
          fontStyle: 'italic',
          borderLeft: '3px solid var(--accent)',
          paddingLeft: '1.25rem',
        }}
      >
        {post.excerpt}
      </blockquote>

      <div className="blog-post-body">{renderMarkdownBlocks(content)}</div>

      <div
        style={{
          marginTop: '4rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Link href="/blog/" className="blog-back-link" style={{ marginBottom: 0 }}>
          ← All posts
        </Link>
        <Link
          href="/#contact"
          style={{
            fontFamily: 'var(--mono)',
            fontSize: '0.78rem',
            color: 'var(--accent)',
            textDecoration: 'none',
          }}
        >
          Get in touch →
        </Link>
      </div>
    </article>
  )
}
