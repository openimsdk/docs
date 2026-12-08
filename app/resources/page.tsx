import Image from "next/image"
import { ArrowRight, BookOpen, Code2, FolderOpen, Github, Play } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FinalCta, PageContainer, ReferenceHero, SectionHeading } from "@/components/marketing"
import { Button } from "@/components/ui/button"
import { createPageMetadata } from "@/lib/seo"

export const revalidate = 3600

export const metadata = createPageMetadata({
  title: "开发教程、部署指南与视频课程",
  description: "OpenIM 开发者教程包含 SDK 快速接入、REST API、服务端部署、客户端集成、示例项目与视频课程。",
  path: "/resources",
  keywords: ["OpenIM 教程", "IM SDK 教程", "OpenIM 部署", "即时通讯开发", "OpenIM 视频教程"],
  image: "/images/openim-architecture.jpg",
  imageAlt: "OpenIM 开发教程与技术架构",
})

const bilibiliSpaceUrl = "https://space.bilibili.com/3546742869986240"
const bilibiliUserId = 3546742869986240

const documentLinks = [
  { title: "快速开始指南", description: "SDK 接入与基础配置", href: "https://docs.openim.io/zh/docs/guides/getting-started/overview", tag: "入门" },
  { title: "API 参考文档", description: "接口、参数和返回值说明", href: "https://docs.openim.io/zh/platform-api/overview", tag: "API" },
  { title: "服务端部署指南", description: "服务端安装与部署说明", href: "https://docs.openim.io/zh/docs/guides/deployment", tag: "部署" },
  { title: "客户端集成指南", description: "多端 SDK 集成说明", href: "https://docs.openim.io/zh/docs/guides/integration", tag: "集成" },
] as const

const fallbackVideoTutorials = [
  {
    bvid: "BV1g9doYbEqr",
    title: "如何快速集成 IM 通讯？试试 OpenIM",
    duration: 35,
    cover: "https://i1.hdslb.com/bfs/archive/fb5c6591bbbdc6d714343603af2eb997b213ff6e.jpg",
  },
  {
    bvid: "BV1MtcSz3Edi",
    title: "几分钟搞定！Docker 本地部署 OpenIM",
    duration: 806,
    cover: "https://i0.hdslb.com/bfs/archive/304a85f655e8f4d836794e890be87d7f77d588b0.jpg",
  },
  {
    bvid: "BV1uQQBB9EEL",
    title: "【OpenIM 实战】手把手教你在 iOS 跑通即时通讯 Demo",
    duration: 120,
    cover: "https://i0.hdslb.com/bfs/archive/c416f4b0a86ecef31616aef941d4110cd5f97eed.jpg",
  },
  {
    bvid: "BV1qLXeBRETf",
    title: "跨平台 IM 怎么跑？带你从零编译 OpenIM Flutter Demo",
    duration: 272,
    cover: "https://i2.hdslb.com/bfs/archive/77384ddfef583c1ead3c1ea9fbf7d1ab3e6582b9.jpg",
  },
] as const

type BilibiliVideoResponse = {
  code: number
  data?: {
    bvid: string
    duration: number
    owner: { mid: number }
    pic: string
    state: number
    title: string
  }
}

async function getVideoTutorials() {
  return Promise.all(
    fallbackVideoTutorials.map(async (fallbackVideo) => {
      try {
        const response = await fetch(`https://api.bilibili.com/x/web-interface/view?bvid=${fallbackVideo.bvid}`, {
          headers: { "User-Agent": "Mozilla/5.0 OpenIM Website" },
          next: { revalidate },
        })

        if (!response.ok) return fallbackVideo

        const payload = await response.json() as BilibiliVideoResponse
        const video = payload.data

        if (payload.code !== 0 || !video || video.owner.mid !== bilibiliUserId || video.state !== 0) {
          return fallbackVideo
        }

        return {
          bvid: video.bvid,
          title: video.title,
          duration: video.duration,
          cover: video.pic.replace(/^http:/, "https:"),
        }
      } catch {
        return fallbackVideo
      }
    }),
  )
}

function formatVideoDuration(duration: number) {
  const minutes = Math.floor(duration / 60)
  const seconds = duration % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

const articles = [
  { title: "OpenIMSDK Wasm Client SDK 架构介绍", description: "Wasm Client SDK 架构与实现", date: "2025-04-16", href: "https://zhuanlan.zhihu.com/p/1895770217390534984" },
  { title: "OpenIM 源码部署指南", description: "源码部署流程和注意事项", date: "2024-01-09", href: "https://zhuanlan.zhihu.com/p/676794739" },
  { title: "OpenIM 二次开发文档", description: "二次开发与扩展指南", date: "2025-01-09", href: "https://zhuanlan.zhihu.com/p/16818559277" },
] as const

const quickLinks = [
  { icon: Github, title: "GitHub 仓库", description: "源码、Issue 与 Pull Request", href: "https://github.com/openimsdk" },
  { icon: BookOpen, title: "官方文档", description: "SDK、API 与部署文档", href: "https://docs.openim.io/zh" },
  { icon: FolderOpen, title: "示例项目", description: "多端示例与 Demo", href: "https://docs.openim.io/zh" },
] as const

export default async function ResourcesPage() {
  const videoTutorials = await getVideoTutorials()

  return (
    <div className="reference-site-page min-h-screen bg-white">
      <Header variant="home" />
      <main className="pt-[72px]">
        <ReferenceHero eyebrow="OPENIM 教程" title="从接入到部署的开发教程" description="提供 SDK、API、部署文档、示例项目和视频教程，帮助开发者完成集成与上线。" actions={<><Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-6 text-white"><a href="https://docs.openim.io/zh" target="_blank" rel="noopener noreferrer">查看开发文档</a></Button><Button size="lg" variant="outline" asChild className="home-hero-secondary h-12 rounded-xl px-6 text-white"><a href="https://github.com/openimsdk" target="_blank" rel="noopener noreferrer">查看 GitHub</a></Button></>} />
        {/*
          <div className="hero-grid absolute inset-0 opacity-50" />
          <PageContainer className="relative grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="animate-rise-in">
              <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-cyan-300">OPENIM 开发资源</p>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-[56px]">从接入到部署的开发资源</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">提供 SDK、API、部署文档、示例项目和视频教程，帮助开发者完成集成与上线。</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button size="lg" asChild className="h-12 rounded-lg bg-cyan-400 px-6 text-slate-950 hover:bg-cyan-300">
                  <a href="https://docs.openim.io/zh" target="_blank" rel="noopener noreferrer">查看开发文档</a>
                </Button>
                <Button size="lg" variant="outline" asChild className="h-12 rounded-lg border-slate-600 bg-transparent px-6 text-white hover:bg-slate-900 hover:text-white">
                  <a href="https://github.com/openimsdk" target="_blank" rel="noopener noreferrer">查看 GitHub</a>
                </Button>
              </div>
            </div>
            <div className="premium-card-dark p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-blue-800 pb-5">
                <div className="flex items-center gap-3 text-sm font-semibold text-white"><BookOpen className="size-5 text-cyan-300" />开发导航</div>
                <span className="text-xs tracking-[0.14em] text-blue-300">DEVELOPER HUB</span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {quickLinks.map(({ icon: Icon, title, description, href }) => (
                  <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="group border border-blue-800 bg-blue-950/40 p-4 transition-colors hover:border-cyan-400">
                    <Icon className="size-5 text-cyan-300" />
                    <h2 className="mt-6 text-sm font-semibold text-white">{title}</h2>
                    <p className="mt-2 text-xs leading-5 text-blue-200">{description}</p>
                  </a>
                ))}
              </div>
            </div>
          </PageContainer>
        </section> */}

        <section className="site-section">
          <PageContainer>
            <SectionHeading eyebrow="技术文档" title="SDK、API 与部署文档" description="按开发阶段选择相应文档，快速定位接入内容。" />
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-2">
              {documentLinks.map((document) => (
                <a key={document.title} href={document.href} target="_blank" rel="noopener noreferrer" className="group bg-white p-6 transition-colors hover:bg-blue-50/70 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{document.tag}</span>
                    <ArrowRight className="size-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-700" />
                  </div>
                  <h2 className="mt-6 text-lg font-semibold text-slate-950">{document.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{document.description}</p>
                </a>
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="site-section border-y border-slate-200 bg-slate-50">
          <PageContainer>
            <SectionHeading eyebrow="视频教程" title="跟随视频完成集成与部署" description="从快速体验到服务端部署，了解 OpenIM 的实际开发流程。" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {videoTutorials.map((videoItem) => (
                <a key={videoItem.bvid} href={`https://www.bilibili.com/video/${videoItem.bvid}`} target="_blank" rel="noopener noreferrer" className="group premium-card overflow-hidden">
                  <div className="relative aspect-video overflow-hidden bg-slate-950">
                    <Image
                      src={videoItem.cover}
                      alt={`${videoItem.title} 视频封面`}
                      fill
                      unoptimized
                      referrerPolicy="no-referrer"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, calc(100vw - 40px)"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 bg-slate-950/10 transition-colors group-hover:bg-slate-950/25" aria-hidden="true" />
                    <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-700 shadow-lg transition-transform group-hover:scale-105" aria-hidden="true">
                      <Play className="ml-0.5 size-5 fill-current" />
                    </span>
                    <span className="absolute bottom-3 right-3 rounded bg-slate-950/85 px-2 py-1 text-xs text-white">{formatVideoDuration(videoItem.duration)}</span>
                  </div>
                  <h2 className="p-5 text-base font-semibold leading-6 text-slate-950">{videoItem.title}</h2>
                </a>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button size="lg" variant="outline" asChild className="h-11 rounded-xl border-blue-200 bg-white px-6 text-blue-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">
                <a href={bilibiliSpaceUrl} target="_blank" rel="noopener noreferrer">查看更多视频</a>
              </Button>
            </div>
          </PageContainer>
        </section>

        <section className="site-section">
          <PageContainer className="site-section-grid grid lg:grid-cols-[0.72fr_1.28fr]">
            <SectionHeading eyebrow="技术文章" title="架构、部署与二次开发" description="阅读 OpenIM 技术团队整理的实践文章。" />
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {articles.map((article) => (
                <a key={article.title} href={article.href} target="_blank" rel="noopener noreferrer" className="group grid gap-3 py-6 sm:grid-cols-[110px_1fr_auto] sm:items-center">
                  <span className="text-xs font-medium text-slate-400">{article.date}</span>
                  <div><h2 className="font-semibold text-slate-950 transition-colors group-hover:text-blue-700">{article.title}</h2><p className="mt-2 text-sm text-slate-600">{article.description}</p></div>
                  <BookOpen className="size-4 text-slate-300 group-hover:text-blue-700" />
                </a>
              ))}
            </div>
          </PageContainer>
        </section>

      </main>
      <FinalCta
        title="从文档或源码开始"
        description="查看快速开始、多端 SDK 与 REST API，完成第一次 OpenIM 接入。"
        primaryAction={{ label: "查看开发文档", href: "https://docs.openim.io/zh", external: true }}
        secondaryActions={[{ label: "查看 GitHub 源码", href: "https://github.com/openimsdk", external: true }]}
      />
      <Footer />
    </div>
  )
}
