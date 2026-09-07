import Link from "next/link"
import { ArrowRight, Braces, Code2, Globe2, Server, Smartphone, Terminal } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FeatureList, FinalCta, PageContainer, ReferenceHero, SectionHeading } from "@/components/marketing"
import { Button } from "@/components/ui/button"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "即时通讯 SDK、REST API 与 Webhook",
  description: "OpenIM 提供 iOS、Android、Web、Flutter、Electron 等多端即时通讯 SDK，以及 REST API 和 Webhook 集成能力。",
  path: "/sdk",
  keywords: ["IM SDK", "即时通讯 SDK", "Flutter IM SDK", "Electron IM SDK", "REST API", "Webhook"],
  image: "/images/sdk-bg.png",
  imageAlt: "OpenIM 多端 SDK 与开放接口",
})

const sdkPlatforms = [
  { icon: Terminal, title: "Go IMSDK", description: "Go 核心 SDK，提供统一接口与本地存储" },
  { icon: Smartphone, title: "iOS IMSDK", description: "支持 Swift 和 Objective-C" },
  { icon: Smartphone, title: "Android IMSDK", description: "支持 Java 和 Kotlin" },
  { icon: Terminal, title: "Flutter IMSDK", description: "Flutter 跨平台客户端 SDK" },
  { icon: Code2, title: "Electron IMSDK", description: "支持 Windows、macOS 和 Linux" },
  { icon: Globe2, title: "WASM IMSDK", description: "WebAssembly 客户端 SDK" },
  { icon: Braces, title: "UniApp Native IMSDK", description: "UniApp 原生插件" },
  { icon: Smartphone, title: "React Native IMSDK", description: "React Native 移动端 SDK" },
  { icon: Terminal, title: "C IMSDK", description: "面向 C 语言项目的客户端 SDK" },
  { icon: Globe2, title: "JS IMSDK", description: "JavaScript Web SDK" },
  { icon: Braces, title: "UniApp Full IMSDK", description: "UniApp 完整客户端 SDK" },
] as const

const apiGroups = [
  {
    icon: Server,
    title: "REST API",
    description: "通过 HTTP 接口管理用户、群组和业务消息。",
    items: ["创建群组与推送消息", "用户管理与权限控制", "JSON 数据与标准 HTTP 协议"],
    href: "https://docs.openim.io/zh-Hans/restapi/apis/introduction",
    linkLabel: "查看 API 文档",
  },
  {
    icon: Code2,
    title: "Webhook 回调",
    description: "接收消息、用户和群组事件，连接企业业务逻辑。",
    items: ["消息发送前后回调", "用户上线与离线通知", "群组事件与自定义处理"],
    href: "https://docs.openim.io/zh-Hans/restapi/webhooks/introduction",
    linkLabel: "查看 Webhook 文档",
  },
] as const

const docsHref = "https://docs.openim.io/zh-hans/sdks/introduction"

export default function SDKPage() {
  return (
    <div className="reference-site-page min-h-screen bg-white">
      <Header variant="home" />
      <main className="pt-[72px]">
        <ReferenceHero eyebrow="OPENIM SDK" title="多端 SDK 与开放接口" description="提供 iOS、Android、Web、Flutter 和桌面端 SDK，并通过 REST API 与 Webhook 连接现有业务系统。" actions={<><Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-6 text-white"><a href={docsHref} target="_blank" rel="noopener noreferrer">查看开发文档</a></Button><Button size="lg" variant="outline" asChild className="home-hero-secondary h-12 rounded-xl px-6 text-white"><Link href="/community#github">访问 GitHub</Link></Button></>} />

        <section id="sdk-download" className="site-section scroll-mt-24">
          <PageContainer>
            <SectionHeading eyebrow="客户端 SDK" title="覆盖主流客户端平台" description="选择对应技术栈，查看接入文档与示例。" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {sdkPlatforms.map(({ icon: Icon, title, description }) => (
                <a key={title} href={docsHref} target="_blank" rel="noopener noreferrer" className="premium-card group flex min-h-[220px] flex-col p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="icon-tile"><Icon className="size-5" /></span>
                    <ArrowRight className="size-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-700" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-950">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                </a>
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="site-section border-y border-slate-200 bg-slate-50">
          <PageContainer>
            <SectionHeading eyebrow="服务端集成" title="REST API 与 Webhook" description="将用户、群组、消息与业务事件接入现有系统。" />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {apiGroups.map(({ icon: Icon, title, description, items, href, linkLabel }) => (
                <article key={title} className="premium-card p-7 sm:p-8">
                  <span className="icon-tile"><Icon className="size-5" /></span>
                  <h2 className="mt-7 text-2xl font-semibold text-slate-950">{title}</h2>
                  <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
                  <FeatureList items={[...items]} className="mt-7 border-t border-slate-200 pt-6" />
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">
                    {linkLabel} <ArrowRight className="size-4" />
                  </a>
                </article>
              ))}
            </div>
          </PageContainer>
        </section>
      </main>
      <FinalCta
        title="将 OpenIM 接入你的业务系统"
        description="查看 SDK 与 API 文档，或联系我们了解商业版集成方案。"
        primaryAction={{ label: "开发文档", href: "https://docs.openim.io", external: true }}
        secondaryActions={[
          { label: "访问 GitHub", href: "https://github.com/openimsdk", external: true },
        ]}
      />
      <Footer />
    </div>
  )
}
