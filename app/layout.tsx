import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-mono-face',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://joinmaxform.com'),
  title: 'MaxForm: look better, come across better',
  description:
    'A face scan that reads your skin and a 10-second scan of how you talk. You get a short weekly plan with the source behind every tip. iPhone, free during beta.',
  openGraph: {
    title: 'MaxForm',
    description:
      'A face scan that reads your skin and a 10-second scan of how you talk. A short weekly plan, every tip sourced.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
