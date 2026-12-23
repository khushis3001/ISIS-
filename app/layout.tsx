import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ISIS | Integrated StormWater Intelligence System',
  description: 'National urban flood nowcasting and stormwater intelligence dashboard for India. Explore illustrative flood forecasts, drain health, sensor simulation, and flood-safe routing.',
  generator: 'ISIS Demonstration Prototype',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f3f6f5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        <div id="google_translate_element" className="google-translate-hidden" />
        <Script id="google-translate-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: `window.googleTranslateElementInit = function () { if (window.google && window.google.translate) new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'hi,bn,mr,ta,te,gu,kn', autoDisplay: false }, 'google_translate_element'); };` }} />
        <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="afterInteractive" />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
