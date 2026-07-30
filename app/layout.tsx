import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/sonner'
import { LanguageProvider } from '@/components/language-provider'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter'
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'Spiritual Gravity Center Church | SGCC',
  description: 'Welcome to Spiritual Gravity Center Church - Revealing Jesus Christ and His accomplished works. Join our community in Burundi for spiritual growth, social impact, and community support.',
  keywords: ['church', 'Burundi', 'Christian', 'spiritual growth', 'SGCC', 'Jesus Christ', 'community'],
  openGraph: {
    title: 'Spiritual Gravity Center Church | SGCC',
    description: 'Revealing Jesus Christ and His accomplished works',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          {children}
          <Toaster />
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}
