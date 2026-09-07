import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/seo"

const routes = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/product/im", changeFrequency: "monthly", priority: 0.9 },
  { path: "/product/audio-video", changeFrequency: "monthly", priority: 0.9 },
  { path: "/localization", changeFrequency: "monthly", priority: 0.8 },
  { path: "/enterprise", changeFrequency: "monthly", priority: 0.8 },
  { path: "/sdk", changeFrequency: "weekly", priority: 0.8 },
  { path: "/community", changeFrequency: "daily", priority: 0.7 },
  { path: "/resources", changeFrequency: "weekly", priority: 0.7 },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency,
    priority,
  }))
}
