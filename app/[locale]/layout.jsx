import { Lato } from 'next/font/google'
import { notFound } from 'next/navigation'
import { locales } from '../../data/locales.js'
import settings from '../../data/settings.js'
import '../../styles/globals.css'
import StyleRegistry from '../style-registry.jsx'

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
})

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  if (!locales.includes(locale)) {
    notFound()
  }

  return {
    title: settings.text[locale].siteTitle,
    icons: {
      icon: [192, 32, 96, 16].map((size) => ({
        url: `/favicon-${size}x${size}.png`,
        type: 'image/png',
        sizes: `${size}x${size}`,
      })),
    },
  }
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params

  return (
    <html lang={locale}>
      <body className={lato.className}>
        <StyleRegistry>{children}</StyleRegistry>
      </body>
    </html>
  )
}
