import type { Metadata } from 'next'
import { JetBrains_Mono, Outfit, Syne } from 'next/font/google'
import '@/styles/globals.css'
import { ThemeProvider } from '@/components/ui/ThemeProvider'
import { AppChrome } from '@/components/ui/AppChrome'

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: 'Ayush Soni — Backend Software Engineer',
  description:
    '~3 years building scalable Java & Spring Boot microservices, Kafka event pipelines, and Camunda BPM workflows for enterprise platforms.',
  keywords: ['Java', 'Spring Boot', 'Microservices', 'Backend Engineer', 'Kafka', 'PostgreSQL', 'Camunda BPM'],
  authors: [{ name: 'Ayush Soni' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Ayush Soni — Backend Software Engineer',
    description:
      'Scalable Java & Spring Boot microservices, Kafka event pipelines, and AI-augmented backend systems.',
    siteName: 'Ayush Soni',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayush Soni — Backend Software Engineer',
    description:
      'Scalable Java & Spring Boot microservices, Kafka event pipelines, and AI-augmented backend systems.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${jetbrainsMono.variable} ${outfit.variable}`}
    >
      <body>
        <ThemeProvider>
          <AppChrome>{children}</AppChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}
