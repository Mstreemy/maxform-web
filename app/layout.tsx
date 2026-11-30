import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://joinmaxform.com'),
  title: 'MaxForm — Your looks and presence, tracked like training data',
  description:
    'MaxForm gives you an objective, trackable score for your Appearance and Presence. Face scan, presence analysis, daily routines, AI mentor, and rankings. Join the waitlist for early access.',
  openGraph: {
    title: 'MaxForm — Level up your look',
    description:
      'An objective score for how you look and how you come across. Track your baseline, follow a daily routine, and glow up. Join the invite-only waitlist.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f8fb',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
