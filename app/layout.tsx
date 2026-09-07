import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { JsonLd } from '@/components/json-ld'
import { getSiteVerification, siteConfig } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: '%s｜OpenIM',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: 'technology',
  keywords: [
    'OpenIM',
    '即时通讯',
    'IM SDK',
    '企业即时通讯',
    '音视频通话',
    '视频会议',
    '私有化部署',
    '国产化适配',
    '开源即时通讯',
  ],
  alternates: {
    canonical: '/',
    languages: {
      'zh-CN': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.socialImage,
        width: 1448,
        height: 1086,
        alt: 'OpenIM 企业即时通讯与音视频产品界面',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: getSiteVerification(),
  icons: {
    icon: [
      {
        url: '/images/openim-logo.png',
        type: 'image/png',
      },
    ],
    apple: '/images/openim-logo.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#020521',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="bg-background" data-scroll-behavior="smooth">
      <body className="font-sans antialiased bg-background">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${siteConfig.url}/#organization`,
                name: siteConfig.name,
                url: siteConfig.url,
                logo: `${siteConfig.url}/images/openim-logo.png`,
                email: siteConfig.email,
                sameAs: [siteConfig.github],
              },
              {
                '@type': 'WebSite',
                '@id': `${siteConfig.url}/#website`,
                name: 'OpenIM 中文官网',
                url: siteConfig.url,
                description: siteConfig.description,
                inLanguage: siteConfig.language,
                publisher: {
                  '@id': `${siteConfig.url}/#organization`,
                },
              },
              {
                '@type': 'SoftwareApplication',
                '@id': `${siteConfig.url}/#software`,
                name: siteConfig.name,
                url: siteConfig.url,
                description: siteConfig.description,
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Windows, macOS, Linux, iOS, Android, HarmonyOS, Web',
                codeRepository: siteConfig.github,
                publisher: {
                  '@id': `${siteConfig.url}/#organization`,
                },
              },
            ],
          }}
        />
        {children}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
