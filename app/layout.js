import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata = {
  title: 'Muhammad Saad | Senior React Native Developer',
  description: 'Senior React Native Developer with 5+ years shipping production iOS & Android apps. TypeScript, New Architecture, Firebase, EAS & Fastlane.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <head>
        {/* apply saved theme before paint to avoid a flash */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
