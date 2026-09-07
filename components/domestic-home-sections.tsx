import Image from "next/image"
import Link from "next/link"
import { PageContainer } from "@/components/marketing"
import { Button } from "@/components/ui/button"

export function DomesticHeroVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-700/70 bg-[#081a34] p-2 shadow-[0_24px_80px_-38px_rgba(14,165,233,.85)] lg:scale-[1.04] lg:origin-right">
      <Image src="/images/home-hero-enterprise-av.png" alt="OpenIM 企业即时通讯与视频会议产品界面" width={1448} height={1086} priority className="aspect-[4/3] w-full rounded-xl object-cover" />
    </div>
  )
}

export function DomesticLocalizationSection() {
  return (
    <section id="localization-support" className="site-section home-localization-showcase home-screen-section scroll-mt-24 border-y border-slate-200 bg-white">
      <PageContainer>
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-3 text-sm font-medium text-slate-600">
            <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
            国产化支持
          </p>
          <h2 className="mt-6 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-[46px]">
            支持国产操作系统、ARM 架构与<span className="home-localization-accent text-blue-500">兼容生态</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            OpenIM 支持多类国产 CPU、操作系统、数据库及基础组件生态，可部署于企业自有环境。
          </p>
        </div>

        <div className="site-section-content mx-auto max-w-[1280px]">
          <Image
            src="/images/openim-domestic-ecosystem-dark.png"
            alt="OpenIMSDK 国产 CPU、操作系统、数据库、中间件与私有化部署兼容生态"
            width={1672}
            height={941}
            sizes="(min-width: 1280px) 1280px, calc(100vw - 40px)"
            className="home-localization-ecosystem-image h-auto w-full object-contain"
          />
        </div>

        <div className="mt-2 flex justify-center sm:mt-4">
          <Button asChild className="h-11 rounded-md bg-blue-700 px-5 text-white hover:bg-blue-800">
            <Link href="/localization">查看国产化方案</Link>
          </Button>
        </div>
      </PageContainer>
    </section>
  )
}

export function DomesticProductSystem() {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-200 bg-[#aabce6] p-2 shadow-[0_24px_60px_-42px_rgba(37,99,235,.45)] sm:p-3">
      <Image src="/images/home-product-architecture.png" alt="OpenIM 从客户端 SDK 到服务端集群的产品架构图" width={1285} height={712} className="h-auto w-full rounded-xl object-contain" />
    </div>
  )
}

export function DomesticDeploymentDiagram() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-blue-700/70 bg-[#06152b] shadow-[0_24px_80px_-38px_rgba(14,165,233,.85)]">
      <Image
        src="/images/home-private-deployment-secure-network.png"
        alt="企业自有服务器与内网环境安全部署示意图"
        width={1448}
        height={1086}
        sizes="(min-width: 1024px) 59vw, calc(100vw - 40px)"
        className="aspect-[4/3] h-auto w-full object-contain"
      />
    </div>
  )
}
