import './globals.css'

export const metadata = {
  title: 'Muhammad Saad | Senior React Native Engineer',
  description: 'Senior React Native Engineer with 5+ years building cross-platform iOS & Android apps. Specialized in TypeScript, Redux, Firebase, and scalable mobile architecture.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
