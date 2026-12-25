'use client'

import dynamic from 'next/dynamic'
import { Cursor } from '@/components/ui/Cursor'
import { Navbar } from '@/components/ui/Navbar'
import { BackToTop } from '@/components/ui/BackToTop'
import { MotionProvider } from '@/components/ui/MotionProvider'
import { LogoMark } from '@/components/ui/LogoMark'

const BackgroundCanvas = dynamic(
  () => import('@/components/ui/BackgroundCanvas').then((m) => m.BackgroundCanvas),
  { ssr: false }
)

export function AppChrome({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <BackgroundCanvas />
      <Cursor />
      <div className="wrapper">
        <Navbar />
        <main>{children}</main>
        <footer>
          <div className="fn">
            <LogoMark size={26} />
            <span>Ayush Soni</span>
          </div>
          <div className="fc">© 2026 — Backend Software Engineer </div>
        </footer>
        <BackToTop />
      </div>
    </MotionProvider>
  )
}
