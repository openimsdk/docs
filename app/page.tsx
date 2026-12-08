import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Code2 } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FinalCta, PageContainer, SectionHeading } from "@/components/marketing"
import { HeroFloatingParticles } from "@/components/hero-floating-particles"
import { Button } from "@/components/ui/button"
import { DomesticDeploymentDiagram, DomesticLocalizationSection, DomesticProductSystem } from "@/components/domestic-home-sections"
import {
  domesticCommercialDelivery,
  domesticIntegrationCapabilities,
  domesticManagementHighlights,
  domesticProductLines,
} from "@/lib/domestic-home-data"

export default function HomePage() {
  return <div className="reference-site-page min-h-screen bg-white">
    <Header variant="home" />
    <main className="pt-[72px]">
      <section className="site-section home-screen-section home-screen-section--hero home-hero-section relative overflow-hidden">
        <div className="home-hero-grid absolute inset-0" aria-hidden="true" />
        <div className="home-hero-glow absolute inset-0" aria-hidden="true" />
        <HeroFloatingParticles />
        <PageContainer className="site-section-grid relative z-[2] grid min-h-full items-center lg:grid-cols-[0.95fr_1.05fr]">
          <div className="home-hero-copy animate-rise-in text-left">
            <p className="home-hero-eyebrow inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-blue-100"><span className="flex size-5 items-center justify-center rounded-md bg-blue-500/70 text-white"><ArrowRight className="size-3.5" /></span>国产化 · 私有化 · 企业级通信</p>
            <h1 className="mt-7 max-w-[590px] text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-white sm:text-6xl lg:text-[54px]">企业级开源即时通讯与<br className="hidden sm:block" />音视频私有化解决方案</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-blue-100/80 sm:text-lg">为企业团队提供安全、可控、可集成的即时通讯与音视频能力。</p>
            <div className="mt-9 flex flex-wrap justify-start gap-3">
              <Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-6 text-white"><Link href="/enterprise#contact">免费试用</Link></Button>
              <Button size="lg" variant="outline" asChild className="home-hero-secondary h-12 rounded-xl px-6 text-white"><Link href="#localization-support">了解更多</Link></Button>
            </div>
          </div>
          <div className="home-hero-media animate-rise-in animation-delay-150">
            <Image
              src="/images/home-hero-enterprise-av.png"
              alt="OpenIM 群聊、音视频通话、多人会议与消息能力产品界面"
              width={1448}
              height={1086}
              sizes="(min-width: 1024px) 50vw, calc(100vw - 40px)"
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </PageContainer>
      </section>

      <DomesticLocalizationSection />

      <section className="site-section home-screen-section home-screen-section--scenes home-product-lines border-y border-slate-200 bg-white">
        <PageContainer>
          <SectionHeading eyebrow="两大产品" title="即时通讯与音视频通话" description="企业即时通讯与实时音视频通话能力可独立选择，也可按项目需求组合交付。" />
          <div className="home-product-lines__grid site-section-content">
            {domesticProductLines.map((item) => <article key={item.name} className="home-product-lines__card">
              {item.name === "即时通讯" ? (
                <div className="home-product-lines__media home-product-lines__media--image">
                  <Image
                    src="/images/im-product-multidevice.png"
                    alt="OpenIM 即时通讯在电脑、平板和手机端的产品界面"
                    width={1448}
                    height={1086}
                    sizes="(min-width: 1280px) 600px, (min-width: 640px) 46vw, calc(100vw - 40px)"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className="home-product-lines__media home-product-lines__media--image">
                  <Image
                    src="/images/audio-video-product-meetings.png"
                    alt="OpenIM 一对一视频通话、多人群聊和多人视频会议界面"
                    width={1448}
                    height={1086}
                    sizes="(min-width: 1280px) 600px, (min-width: 640px) 46vw, calc(100vw - 40px)"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <div className="home-product-lines__body">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <Link href={item.href} className="home-product-lines__link">查看产品 <ArrowRight className="size-4" /></Link>
              </div>
            </article>)}
          </div>
        </PageContainer>
      </section>

      <section id="product-system" className="site-section home-screen-section home-screen-section--product scroll-mt-24">
        <PageContainer>
          <SectionHeading
            eyebrow="完整产品组成"
            title="从客户端到服务端，构成完整的企业通信系统"
            className="max-w-none"
            titleClassName="section-heading__single-line !text-[clamp(.96rem,4.1vw,3rem)]"
          />
          <div className="site-section-content"><DomesticProductSystem /></div>
        </PageContainer>
      </section>

      <section id="private-deployment" className="site-section home-screen-section scroll-mt-24 bg-slate-950">
        <PageContainer className="home-alternating-split">
          <div className="home-alternating-split__copy">
            <SectionHeading inverse eyebrow="私有化部署" title="部署在企业自有服务器与内网环境" description="服务端、客户端和管理后台部署于企业指定网络，拓扑按项目规模规划。" />
            <div className="mt-8 space-y-3 text-base text-slate-200">{["企业自有服务器", "内网或专网环境", "单节点、集群或高可用部署"].map((item) => <div key={item} className="flex items-center gap-3 border-b border-slate-800 pb-3"><Check className="size-4 shrink-0 text-cyan-300" />{item}</div>)}</div>
          </div>
          <div className="home-alternating-split__media home-alternating-split__media--deployment"><DomesticDeploymentDiagram /></div>
        </PageContainer>
      </section>

      <section id="management" className="site-section home-screen-section scroll-mt-24">
        <PageContainer className="home-alternating-split home-alternating-split--media-first">
          <div className="home-alternating-split__copy">
            <SectionHeading
              eyebrow="企业管理能力"
              title="企业级组织与权限管理"
              description="通过管理后台统一管理企业账号、组织通讯录、群组和通讯权限，满足企业组织化管理需求。"
            />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {domesticManagementHighlights.map((item) => <article key={item.name} className="premium-card p-4"><div className="mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" /><h3 className="text-lg font-semibold text-slate-950">{item.name}</h3><p className="mt-2 text-base leading-7 text-slate-600">{item.description}</p></article>)}
            </div>
            <Button asChild className="mt-6 h-11 rounded-xl bg-slate-950 px-5 text-white shadow-lg shadow-slate-950/15 hover:bg-slate-800"><Link href="/product/im">查看产品</Link></Button>
          </div>
          <div className="home-alternating-split__media home-alternating-split__media--image home-alternating-split__media--management home-management-image-frame"><Image src="/images/enterprise-organization-management.png" alt="OpenIM 企业级组织与权限管理后台" width={1672} height={941} className="h-auto w-full object-contain" /></div>
        </PageContainer>
      </section>

      <section id="sdk-integration" className="site-section home-screen-section scroll-mt-24 border-y border-slate-200 bg-[#edf2f7]">
        <PageContainer className="home-alternating-split">
          <div className="home-alternating-split__copy"><SectionHeading eyebrow="SDK 与业务系统集成" title="将即时通讯能力集成到现有业务系统" description="将消息、会话和群组能力接入现有 App、门户或行业系统。" /></div>
          <div className="home-alternating-split__media"><div className="home-alternating-split__visual-grid">{domesticIntegrationCapabilities.map((item) => <article key={item.name} className="premium-card p-6"><span className="icon-tile"><Code2 className="size-5" /></span><h3 className="mt-5 text-lg font-semibold text-slate-950">{item.name}</h3><p className="mt-3 text-base leading-7 text-slate-600">{item.description}</p></article>)}</div></div>
        </PageContainer>
      </section>

      <section id="commercial-delivery" className="site-section home-screen-section home-screen-section--commercial scroll-mt-24">
        <PageContainer className="home-alternating-split home-commercial-stack">
          <div className="home-alternating-split__copy"><SectionHeading eyebrow="商业版本选择" title="根据项目需求选择合适的产品" /></div>
          <div className="home-alternating-split__media home-alternating-split__media--commercial">
            <div className="home-alternating-split__commercial-products">{domesticCommercialDelivery.map((item, index) => <article key={item.name} className="premium-card flex flex-col p-4"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-blue-700">产品方案 0{index + 1}</span><span className="size-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_14px_rgba(37,99,235,.65)]" /></div><h3 className="mt-3 text-lg font-semibold text-slate-950">{item.name}</h3><p className="mt-2 flex-1 text-base leading-7 text-slate-600">{item.description}</p><Link href={item.name === "开源社区版" ? "/community" : "/enterprise#comparison"} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">了解更多 <ArrowRight className="size-4" /></Link></article>)}</div>
          </div>
        </PageContainer>
      </section>
    </main>
    <FinalCta
      title="申请产品演示"
      description="提供用户规模、部署环境和客户端需求，获取版本建议与部署方案。"
      primaryAction={{ label: "免费试用", href: "/enterprise#contact" }}
      secondaryActions={[
        { label: "开发文档", href: "https://docs.openim.io/zh", external: true },
      ]}
    />
    <Footer />
  </div>
}
