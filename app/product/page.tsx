import Image from "next/image"
import Link from "next/link"
import { Check, Code2, Headphones, Server, Settings2, Smartphone, Video } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FeatureList, FinalCta, PageContainer, ReferenceHero, SectionHeading } from "@/components/marketing"
import { DeploymentArchitecture } from "@/components/solution-diagrams"
import { Button } from "@/components/ui/button"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "企业即时通讯产品与开发组件",
  description: "OpenIM 产品聚合页，介绍服务端、多端 SDK、完整客户端、管理后台及音视频通话组件。",
  path: "/product",
  keywords: ["OpenIM 产品", "即时通讯组件", "IM 服务端", "企业客户端"],
  noIndex: true,
})

const productModules = [
  { icon: Server, title: "OpenIM Server", description: "负责消息、用户、群组与开放接口的服务端通信基础。" },
  { icon: Code2, title: "多端 IM SDK", description: "用于在自有客户端和业务应用中集成即时通讯能力。" },
  { icon: Smartphone, title: "完整客户端", description: "商业版本按交付清单提供 PC、Web 与移动端产品。" },
  { icon: Settings2, title: "管理后台", description: "统一管理组织、成员、群组、设备与系统配置。" },
  { icon: Headphones, title: "音视频通话", description: "按方案提供一对一或多人实时音视频通话能力。" },
  { icon: Video, title: "视频会议", description: "按商业版本或项目范围交付会议与屏幕共享能力。" },
]

const messagingFeatures = ["文本、图片、语音、视频与文件消息", "单聊、群聊与群组管理", "消息已读、撤回、引用与转发", "多端登录与消息同步", "自定义消息"]
const adminFeatures = ["组织管理", "成员管理", "群组管理", "通讯权限", "角色与权限", "设备管理"]

export default function ProductPage() {
  return <div className="reference-site-page min-h-screen bg-background">
    <Header variant="home" />
    <main className="pt-[72px]">
      <ReferenceHero eyebrow="OPENIM 产品" title="企业即时通讯产品与开发组件" description="提供完整客户端、管理后台、OpenIM Server、多端 SDK 和开放接口，可私有化部署或接入现有业务系统。" actions={<><Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-6 text-white"><Link href="/enterprise#contact">免费试用</Link></Button><Button size="lg" variant="outline" asChild className="home-hero-secondary h-12 rounded-xl px-6 text-white"><Link href="/sdk">查看 SDK</Link></Button></>} />

      <section id="enterprise-im" className="site-section scroll-mt-24">
        <PageContainer>
          <SectionHeading eyebrow="完整企业即时通讯" title="企业统一管理的即时通讯系统" description="账号由管理员统一创建，客户端同步组织通讯录、消息和群组。" />
          <div className="site-section-content site-section-grid grid items-center lg:grid-cols-[0.8fr_1.2fr]">
            <div><FeatureList items={["完整客户端与管理后台", "组织通讯录与统一账号", "单聊、群聊和多类型消息", "音视频通话能力按版本交付"]} /><Button asChild className="mt-8 h-11 rounded-lg bg-slate-950 text-white hover:bg-slate-800"><Link href="/enterprise#comparison">查看版本对比</Link></Button></div>
            <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:col-span-2"><Image src="/images/home-hero.png" alt="OpenIM 企业即时通讯客户端" width={1200} height={720} className="aspect-[16/8] w-full rounded-xl object-cover object-top" /></div><div className="rounded-xl border border-slate-200 bg-white p-3"><Image src="/images/single-chat-1.png" alt="OpenIM 移动端客户端" width={360} height={640} className="mx-auto h-56 w-auto rounded-lg object-contain" /></div><div className="rounded-xl border border-slate-200 bg-white p-3"><Image src="/images/admin-panel-6.png" alt="OpenIM 管理后台" width={600} height={400} className="h-56 w-full rounded-lg object-cover object-top" /></div></div>
          </div>
        </PageContainer>
      </section>

      <section className="site-section border-y border-slate-200 bg-slate-50">
        <PageContainer>
          <SectionHeading eyebrow="产品模块" title="产品组成" description="具体交付范围以版本清单与合同为准。" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">{productModules.map(({ icon: Icon, title, description }) => <article key={title} className="bg-white p-6 sm:p-7"><Icon className="size-6 text-primary" /><h3 className="mt-6 text-lg font-semibold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{description}</p></article>)}</div>
        </PageContainer>
      </section>

      <section className="site-section">
        <PageContainer className="site-section-grid grid lg:grid-cols-2">
          <div><SectionHeading eyebrow="即时通讯" title="消息与群组" /><FeatureList items={messagingFeatures} className="mt-8" /></div>
          <div className="grid grid-cols-2 gap-4"><Image src="/images/group-chat-1.png" alt="OpenIM 群聊界面" width={500} height={720} className="w-full rounded-2xl border border-slate-200 bg-white object-contain p-2" /><Image src="/images/group-chat-2.png" alt="OpenIM 群组管理界面" width={500} height={720} className="w-full rounded-2xl border border-slate-200 bg-white object-contain p-2" /></div>
        </PageContainer>
      </section>

      <section id="admin-console" className="site-section scroll-mt-24 bg-slate-950">
        <PageContainer className="site-section-grid grid items-center lg:grid-cols-[0.78fr_1.22fr]">
          <div><SectionHeading eyebrow="管理后台" title="企业管理后台" description="统一管理组织、成员、群组、角色和通讯权限。" inverse /><div className="mt-8 grid grid-cols-2 gap-3">{adminFeatures.map((item) => <div key={item} className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-3 text-sm text-slate-200"><Check className="size-4 text-cyan-300" />{item}</div>)}</div></div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-3"><Image src="/images/admin-panel-6.png" alt="OpenIM 企业管理后台" width={1200} height={800} className="w-full rounded-xl object-cover object-top" /></div>
        </PageContainer>
      </section>

      <section className="site-section">
        <PageContainer>
          <SectionHeading eyebrow="实时音视频通话" title="音视频通话与视频会议" description="按商业版本或项目方案交付，功能范围以合同为准。" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2"><article id="audio-video" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 soft-shadow"><Headphones className="size-7 text-primary" /><h3 className="mt-7 text-2xl font-semibold text-slate-950">音视频通话</h3><p className="mt-4 text-base leading-7 text-slate-600">提供一对一或多人音视频通话，并适应弱网环境。</p><Image src="/images/product-video-call.png" alt="OpenIM 音视频通话产品界面" width={760} height={480} className="mt-7 aspect-[16/9] w-full rounded-xl object-cover object-top" /></article><article id="video-meeting" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-7 soft-shadow"><Video className="size-7 text-primary" /><h3 className="mt-7 text-2xl font-semibold text-slate-950">视频会议</h3><p className="mt-4 text-base leading-7 text-slate-600">提供会议、主持控制和屏幕共享，具体范围以合同为准。</p><Image src="/images/group-read.png" alt="OpenIM 视频会议界面" width={760} height={480} className="mt-7 aspect-[16/9] w-full rounded-xl object-cover object-top" /></article></div>
        </PageContainer>
      </section>

      <section id="solutions" className="site-section scroll-mt-24 border-y border-slate-200 bg-slate-50">
        <span id="private-deployment" className="scroll-mt-24" />
        <PageContainer className="site-section-grid grid lg:grid-cols-[0.74fr_1.26fr]">
          <div id="system-integration" className="scroll-mt-24"><SectionHeading eyebrow="私有化与集成" title="私有化部署与系统集成" description="服务端和数据组件部署于企业指定环境，通过开放接口连接业务系统。" /></div>
          <DeploymentArchitecture />
        </PageContainer>
      </section>
    </main>
    <FinalCta
      primaryAction={{ label: "免费试用", href: "/enterprise#contact" }}
      secondaryActions={[
        { label: "商业版本", href: "/enterprise#comparison" },
        { label: "联系商务", href: "mailto:contact@openim.io?subject=OpenIM%20产品咨询" },
      ]}
    />
    <Footer />
  </div>
}
