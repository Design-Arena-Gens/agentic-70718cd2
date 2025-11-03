import './globals.css'

export const metadata = {
  title: 'AIWINER - Neo-Futuristic AI Platform',
  description: 'Experience the future of AI technology',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
