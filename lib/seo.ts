import type { Metadata } from "next"

const DEFAULT_SITE_URL = "https://www.openim.io"
const DEFAULT_SOCIAL_IMAGE = "/images/home-hero-enterprise-av.png"

function resolveSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  if (!configuredUrl) {
    return DEFAULT_SITE_URL
  }

  try {
    return new URL(configuredUrl).origin
  } catch {
    return DEFAULT_SITE_URL
  }
}

export const siteConfig = {
  name: "OpenIM",
  title: "OpenIM - 企业级开源即时通讯与音视频私有化解决方案",
  description:
    "OpenIM 提供 IM 服务端、多端 SDK、完整客户端、管理后台、音视频通话和视频会议能力，支持私有化部署、业务系统集成与国产化适配。",
  url: resolveSiteUrl(),
  locale: "zh_CN",
  language: "zh-CN",
  socialImage: DEFAULT_SOCIAL_IMAGE,
  github: "https://github.com/openimsdk",
  email: "contact@openim.io",
} as const

type PageMetadataOptions = {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string
  imageAlt?: string
  noIndex?: boolean
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = siteConfig.socialImage,
  imageAlt = `${title} - OpenIM`,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`
  const socialTitle = title.includes("OpenIM") ? title : `${title}｜OpenIM`

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
      languages: {
        "zh-CN": canonicalPath,
      },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: canonicalPath,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      images: [
        {
          url: image,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          nocache: true,
        }
      : {
          index: true,
          follow: true,
        },
  }
}

export function getSiteVerification(): Metadata["verification"] {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim()
  const baidu = process.env.BAIDU_SITE_VERIFICATION?.trim()
  const bing = process.env.BING_SITE_VERIFICATION?.trim()
  const other: Record<string, string> = {}

  if (baidu) {
    other["baidu-site-verification"] = baidu
  }

  if (bing) {
    other["msvalidate.01"] = bing
  }

  return {
    ...(google ? { google } : {}),
    ...(Object.keys(other).length > 0 ? { other } : {}),
  }
}
