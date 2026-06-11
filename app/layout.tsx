import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import './globals.css'
import { I18nProvider } from '@/lib/i18n/context'

export const metadata: Metadata = {
  title: 'A²ID Quest — Learning that feels like playing',
  description:
    'The gamified learning platform built by students of the Academy of Artificial Intelligence & Development. Pick a subject, earn XP, climb the leaderboard.',
  applicationName: 'A²ID Quest',
  keywords: ['A2ID', 'education', 'gamification', 'middle school', 'learning platform'],
  openGraph: {
    title: 'A²ID Quest',
    description:
      'A gamified learning platform where students earn XP, unlock badges, and master school subjects.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className="bg-background"
    >
      <body className="font-sans antialiased">
        <I18nProvider>{children}</I18nProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
