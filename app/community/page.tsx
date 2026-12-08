import Image from "next/image"
import Link from "next/link"
import { ArrowRight, GitFork, Github, Star } from "lucide-react"
import { CommunityStats } from "@/components/community-stats"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FinalCta, PageContainer, ReferenceHero, SectionHeading } from "@/components/marketing"
import { Button } from "@/components/ui/button"
import { getCommunityGithubData } from "@/lib/github-community-data"
import { createPageMetadata } from "@/lib/seo"

export const revalidate = 3600

export const metadata = createPageMetadata({
  title: "开源社区与 GitHub 项目",
  description: "加入 OpenIM 开源社区，查看服务端与多端 SDK 仓库、GitHub 项目数据、贡献方式及开发者交流渠道。",
  path: "/community",
  keywords: ["OpenIM 社区", "OpenIM GitHub", "开源 IM", "即时通讯开源项目", "开发者社区"],
  image: "/images/openim-architecture.jpg",
  imageAlt: "OpenIM 开源社区与技术架构",
})

function CommunityPlanetHorizon() {
  const horizonPath = "M -80 232 Q 800 -20 1680 232"

  return (
    <div className="community-planet-horizon" aria-hidden="true">
      <svg viewBox="0 0 1600 240" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="community-horizon-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#60a5fa" stopOpacity="0" />
            <stop offset="0.18" stopColor="#93c5fd" stopOpacity="0.62" />
            <stop offset="0.5" stopColor="#f0f8ff" stopOpacity="1" />
            <stop offset="0.82" stopColor="#93c5fd" stopOpacity="0.62" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="community-planet-horizon__glow community-planet-horizon__glow--wide" d={horizonPath} vectorEffect="non-scaling-stroke" />
        <path className="community-planet-horizon__glow community-planet-horizon__glow--near" d={horizonPath} vectorEffect="non-scaling-stroke" />
        <path className="community-planet-horizon__surface" d={`${horizonPath} L 1680 260 L -80 260 Z`} />
        <path className="community-planet-horizon__line" d={horizonPath} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

function formatRepositoryCount(value: number) {
  return new Intl.NumberFormat("en", {
    notation: value >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value)
}

export default async function CommunityPage() {
  const { repositories, stats } = await getCommunityGithubData()

  return (
    <div className="reference-site-page community-page min-h-screen bg-black">
      <Header variant="home" />
      <main className="pt-[72px]">
        <div className="community-hero-stage">
          <ReferenceHero
            eyebrow="OPENIM 开源社区"
            title="与全球开发者共建 OpenIM"
            description="查看服务端与多端 SDK 源码，提交 Issue 与贡献，或加入微信社区交流。"
            actions={(
              <>
                <Button size="lg" asChild><a href="https://github.com/openimsdk" target="_blank" rel="noopener noreferrer">查看 GitHub</a></Button>
                <Button size="lg" variant="outline" asChild><Link href="#join-community">加入微信社区</Link></Button>
              </>
            )}
          />
          <CommunityPlanetHorizon />
        </div>

        <section className="community-stats-section" aria-label="GitHub 数据背书">
          <PageContainer><CommunityStats stats={stats} /></PageContainer>
        </section>

        <section id="open-source" className="community-repositories site-section scroll-mt-24 border-y border-slate-800">
          <PageContainer>
            <span id="github" className="scroll-mt-24" />
            <SectionHeading
              eyebrow="GITHUB 开源项目"
              title="服务端与多端 SDK 仓库"
              description="查看我们的开源仓库，Star、Fork 或参与贡献。"
              align="center"
              inverse
            />
            <div className="community-repository-grid">
              {repositories.map((repository) => (
                <a key={repository.name} href={repository.href} target="_blank" rel="noopener noreferrer" className="community-repository-card group">
                  <div className="community-repository-card__title">
                    <Github aria-hidden="true" />
                    <h2>{repository.name}</h2>
                    <ArrowRight className="community-repository-card__arrow" aria-hidden="true" />
                  </div>
                  <p>{repository.description}</p>
                  <div className="community-repository-card__meta" aria-label={`${repository.stars} Stars，${repository.forks} Forks，主要语言 ${repository.language}`}>
                    <span><Star aria-hidden="true" />{formatRepositoryCount(repository.stars)}</span>
                    <span><GitFork aria-hidden="true" />{formatRepositoryCount(repository.forks)}</span>
                    <span><i aria-hidden="true" />{repository.language}</span>
                  </div>
                </a>
              ))}
            </div>
            <div className="community-repositories__action">
              <Button variant="outline" size="lg" asChild>
                <a href="https://github.com/openimsdk" target="_blank" rel="noopener noreferrer">查看全部仓库<ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
          </PageContainer>
        </section>

        <section id="join-community" className="community-join site-section scroll-mt-24">
          <PageContainer className="community-join__layout">
            <div className="community-join__copy">
              <SectionHeading
                eyebrow="开发者交流"
                title="加入 OpenIM 技术社区"
                description="扫码加入微信社区，与开发者交流 SDK 接入、服务端部署和问题排查。"
                inverse
              />
              <div className="community-join__topics" aria-label="社区交流方向">
                {[
                  "SDK 接入",
                  "部署与运维",
                  "Issue 与贡献",
                ].map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <div className="community-qr-panel">
              <strong>扫码加入微信社区</strong>
              <div className="community-qr-panel__code">
                <Image src="/images/community-qrcode.png" alt="OpenIM 微信技术社区二维码" width={320} height={320} className="h-auto w-full" />
              </div>
              <p>微信号：OpenIMSDK-RTC</p>
            </div>
          </PageContainer>
        </section>
      </main>
      <FinalCta
        title="加入 OpenIM 开源社区"
        description="查看源码、参与贡献，或加入微信社区交流 SDK 接入与服务端部署。"
        primaryAction={{ label: "查看 GitHub", href: "https://github.com/openimsdk", external: true }}
        secondaryActions={[
          { label: "查看开发文档", href: "https://docs.openim.io/zh", external: true },
        ]}
      />
      <Footer />
    </div>
  )
}
