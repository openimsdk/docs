import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Laptop,
  MonitorSmartphone,
  Server,
} from "lucide-react"
import { PageContainer, SectionHeading } from "@/components/marketing"
import { ParticleWaveDivider } from "@/components/particle-wave-divider"
import { Button } from "@/components/ui/button"
import { localizationEcosystemGroups } from "@/lib/localization-page-data"

function HeroArchitecture() {
  return (
    <Image
      src="/images/localization-hero-technology-stack.png"
      alt="国产 CPU、操作系统、中间件、数据库与服务端组成的国产化技术栈"
      width={1448}
      height={1086}
      priority
      sizes="(min-width: 1280px) 700px, (min-width: 1024px) 54vw, calc(100vw - 40px)"
      className="h-auto w-full rounded-3xl border border-blue-400/30 object-contain shadow-[0_32px_90px_-48px_rgba(37,99,235,.95)]"
    />
  )
}

const adaptationSolutions = [
  {
    icon: Laptop,
    eyebrow: "PC 客户端适配",
    title: "国产桌面客户端适配",
    description: "OpenIM PC 客户端采用 Electron 构建，支持 Windows、macOS 及各类 Linux 发行版，已适配统信 UOS 与麒麟操作系统，可在国产桌面环境中稳定运行。",
  },
  {
    icon: MonitorSmartphone,
    eyebrow: "移动端适配",
    title: "HarmonyOS 与多端移动适配",
    description: "OpenIM 移动端支持 HarmonyOS 原生开发、基于 Flutter 的鸿蒙适配方案及 Android 客户端，满足不同项目的移动端适配需求。",
  },
  {
    icon: Server,
    eyebrow: "服务端适配",
    title: "国产 ARM 服务端部署",
    description: "OpenIM 服务端采用 Go 语言开发，具备跨平台编译能力，支持在鲲鹏、飞腾、树莓派等 ARM 架构环境中运行，满足国产服务器部署需求。",
  },
] as const

const localizationAdvantages = [
  {
    title: "跨平台适配",
    description: "PC 客户端基于 Electron 构建，支持统信 UOS、麒麟操作系统及各类 Linux 发行版。",
  },
  {
    title: "鸿蒙多端支持",
    description: "移动端支持 HarmonyOS 原生开发、Flutter 鸿蒙适配方案及 Android 客户端。",
  },
  {
    title: "ARM 架构部署",
    description: "服务端基于 Go 语言开发，支持鲲鹏、飞腾、树莓派等 ARM 架构环境。",
  },
  {
    title: "完整生态兼容",
    description: "支持国产 CPU、操作系统、数据库、中间件及对象存储等基础组件生态。",
  },
] as const

export function LocalizationPageContent() {
  return (
    <main className="pt-[72px]">
      <div className="localization-hero-stage">
        <section className="reference-inner-hero localization-hero relative overflow-hidden">
          <div className="home-hero-grid absolute inset-0" aria-hidden="true" />
          <PageContainer className="relative grid min-h-[640px] items-center gap-12 py-16 lg:grid-cols-[minmax(0,.86fr)_minmax(0,1.14fr)] lg:py-20">
            <div className="animate-rise-in min-w-0">
              <p className="home-hero-eyebrow inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-blue-100">
                <span className="flex size-5 items-center justify-center rounded-md bg-blue-500/70"><ArrowRight className="size-3.5" /></span>
                国产化解决方案
              </p>
              <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl lg:text-[64px]">全面适配国产化技术栈</h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100/80 sm:text-lg">
                OpenIM 适配国产 CPU、操作系统、数据库及中间件，覆盖 PC、移动端与服务端，满足企业国产化即时通讯与音视频通话系统建设需求。
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button size="lg" asChild><Link href="#localization-contact">申请国产化方案</Link></Button>
                <Button size="lg" variant="outline" asChild><Link href="#localization-scope">查看适配范围</Link></Button>
              </div>
            </div>
            <div className="animate-rise-in animation-delay-150"><HeroArchitecture /></div>
          </PageContainer>
        </section>

        <ParticleWaveDivider />
      </div>

      <section id="localization-ecosystem" className="localization-section site-section scroll-mt-24 border-b border-slate-800">
        <PageContainer>
          <SectionHeading inverse eyebrow="国产化兼容生态" title="覆盖国产软硬件与基础组件生态" description="集中展示 OpenIM 当前覆盖的国产 CPU、操作系统、数据库及中间件范围，具体组合以项目环境确认结果为准。" />
          <div className="localization-ecosystem-figure mt-10">
            <Image src="/images/localization-compatibility-ecosystem.png" alt="OpenIM 国产 CPU、操作系统、数据库与中间件兼容生态" width={1916} height={821} sizes="(min-width: 1280px) 1280px, calc(100vw - 40px)" className="h-auto w-full object-contain" />
          </div>
          <div className="sr-only">
            {localizationEcosystemGroups.map((group) => <div key={group.category}><h3>{group.category}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}
          </div>
        </PageContainer>
      </section>

      <section className="localization-section localization-section--raised site-section border-b border-slate-800">
        <PageContainer>
          <div className="localization-adaptation-heading">
            <p>三端国产化适配</p>
            <h2>PC、移动端与服务端适配方案</h2>
            <div>分别说明客户端与服务端的国产化适配能力与适用环境。</div>
          </div>
          <div className="localization-adaptation-grid">
            {adaptationSolutions.map(({ icon: Icon, eyebrow, title, description }) => (
              <article key={title} className="localization-adaptation-row">
                <span className="localization-adaptation-row__icon"><Icon aria-hidden="true" /></span>
                <div className="localization-adaptation-row__copy">
                  <p>{eyebrow}</p>
                  <h3>{title}</h3>
                  <div className="localization-adaptation-row__description">{description}</div>
                </div>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <section id="localization-scope" className="localization-section site-section scroll-mt-24">
        <PageContainer>
          <SectionHeading inverse title="国产化方案优势" description="从桌面客户端、移动端到服务端，OpenIM 提供完整的国产化适配能力，满足不同软硬件环境下的部署与使用需求。" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {localizationAdvantages.map((advantage) => (
              <article key={advantage.title} className="min-h-48 rounded-2xl border border-slate-800 p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-white">{advantage.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">{advantage.description}</p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
    </main>
  )
}
