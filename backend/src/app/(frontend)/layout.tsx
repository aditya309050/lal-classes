import React from 'react'

export const metadata = {
  title: 'Lal Classes Concept School — CMS',
  description: 'Admin & API Server for Lal Classes Concept School',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
