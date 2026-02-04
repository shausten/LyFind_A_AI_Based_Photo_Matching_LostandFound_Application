import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LyFind - Lost & Found',
  description: 'Lyceum of Subic Bay Lost & Found Platform',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" style={inter.style}>
      <body className={`${inter.className} font-sans antialiased`}>{children}</body>
    </html>
  )
}
