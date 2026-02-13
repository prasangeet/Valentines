import type { Metadata } from 'next'
import { Geist, Geist_Mono, Pacifico, Fredoka } from 'next/font/google'

import './globals.css'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })
const pacifico = Pacifico({ subsets: ['latin'], weight: '400', variable: '--font-pacifico' })
const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka' })

export const metadata: Metadata = {
  title: 'Will You Be My Valentine?',
  description: 'A fun interactive valentine game with hearts, confetti, and a running away button!',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} ${pacifico.variable} ${fredoka.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
