import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Muhammad Affan - Adobe Creative Portfolio',
  description: 'A digital showcase of Adobe Creative projects including video editing, motion graphics, branding, and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.variable}>
        {children}
        <Footer />
      </body>
    </html>
  )
}
