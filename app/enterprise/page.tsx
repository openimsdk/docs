import Link from "next/link"
import { Building2, Check, Code2, Headphones, Mail, PhoneCall, Server, X } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { PageContainer, ReferenceHero, SectionHeading } from "@/components/marketing"
import { Button } from "@/components/ui/button"
import { createPageMetadata } from "@/lib/seo"
import { versionColumns, versionRows, type VersionValue } from "@/lib/site-data"

export const metadata = createPageMetadata({
  title: "商业版与企业授权",
  description: "OpenIM 商业版提供完整客户端、管理后台、企业授权、国产化支持、高可用集群、K8s 部署与技术支持。",
  path: "/enterprise",
  keywords: ["OpenIM 商业版", "企业即时通讯授权", "IM 私有化部署", "高可用 IM", "K8s 部署"],
  image: "/images/enterprise-features.png",
  imageAlt: "OpenIM 商业版企业级功能",
})

const editions = [
  {
    title: "开源 IM SDK",
    label: "免费",
    description: "提供完整的 IM SDK 和服务端，客户端仅包含基础 Demo。",
    items: ["完整 IM SDK", "服务端部署", "基础 Demo"],
    icon: Code2,
  },
  {
    title: "商业基础版",
    label: "企业授权",
    description: "在开源 IM SDK 基础上提供完整客户端界面，可直接部署使用。",
    items: ["完整 IM SDK", "完整客户端", "国产化支持"],
    icon: Building2,
  },
  {
    title: "商业高级版",
    label: "企业级",
    description: "面向高可用集群、K8s 部署、视频会议与高性能场景。",
    items: ["包含基础版能力", "高可用与 K8s", "深度性能优化"],
    icon: Server,
  },
] as const

const procurementSteps = ["申请演示", "提交资料", "签订合同", "支付款项", "交付产品"] as const

const trialContacts = [
  {
    title: "销售热线",
    value: "19076103852",
    note: "工作日 9:30–18:30",
    href: "tel:19076103852",
    icon: PhoneCall,
    iconClassName: "bg-blue-500/15 text-blue-300",
  },
  {
    title: "商务邮箱",
    value: "contact@openim.io",
    note: "24 小时可留言",
    href: "mailto:contact@openim.io?subject=申请 OpenIM 商业版试用",
    icon: Mail,
    iconClassName: "bg-cyan-500/15 text-cyan-300",
  },
  {
    title: "技术支持",
    value: "contact@openim.io",
    note: "专业团队支持",
    href: "mailto:contact@openim.io?subject=OpenIM 商业版技术支持",
    icon: Headphones,
    iconClassName: "bg-blue-500/15 text-blue-200",
  },
] as const

function ComparisonValue({ value, commercial }: { value: VersionValue; commercial: boolean }) {
  if (value === true) {
    return <Check className="enterprise-comparison-table__check mx-auto" aria-label="支持" />
  }

  if (value === false) {
    return <X className="enterprise-comparison-table__unsupported mx-auto" aria-label="不支持" />
  }

  return (
    <span className={commercial ? "enterprise-comparison-table__value--commercial" : "enterprise-comparison-table__value"}>
      {value}
    </span>
  )
}

export default function EnterprisePage() {
  return (
    <div className="reference-site-page min-h-screen bg-white">
      <Header variant="home" />
      <main className="pt-[72px]">
        <ReferenceHero eyebrow="OPENIM 商业版" title="企业级即时通讯商业版" description="提供完整客户端、管理后台、商业授权、高可用部署与技术支持。" actions={<><Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-6 text-white"><Link href="#contact">免费试用</Link></Button><Button size="lg" variant="outline" asChild className="home-hero-secondary h-12 rounded-xl px-6 text-white"><Link href="#comparison">查看版本对比</Link></Button></>} />
        {/*
          <div className="hero-grid absolute inset-0 opacity-50" />
          <PageContainer className="relative grid items-end gap-12 lg:grid-cols-[1fr_auto]">
            <div className="max-w-4xl animate-rise-in">
              <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-cyan-300">OPENIM 商业版</p>
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-[58px]">企业级即时通讯商业版</h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">提供完整客户端、管理后台、商业授权、高可用部署与技术支持。
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:flex-col">
              <Button size="lg" asChild className="h-12 rounded-lg bg-cyan-400 px-6 text-slate-950 hover:bg-cyan-300">
                <Link href="#contact">免费试用</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="h-12 rounded-lg border-slate-600 bg-transparent px-6 text-white hover:bg-slate-900 hover:text-white">
                <Link href="#comparison">查看版本对比</Link>
              </Button>
            </div>
          </PageContainer>
        </section> */}

        <section className="site-section">
          <PageContainer>
            <SectionHeading eyebrow="产品版本" title="选择合适的 OpenIM 版本" description="从开源技术底座到完整企业级产品。" />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {editions.map(({ icon: Icon, ...edition }) => (
                <article key={edition.title} className="premium-card flex flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile"><Icon className="size-5" /></span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{edition.label}</span>
                  </div>
                  <h2 className="mt-7 text-xl font-semibold text-slate-950">{edition.title}</h2>
                  <p className="mt-3 min-h-20 text-sm leading-7 text-slate-600">{edition.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                    {edition.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <Check className="mt-0.5 size-4 shrink-0 text-blue-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </PageContainer>
        </section>

        <section id="comparison" className="enterprise-comparison-section site-section scroll-mt-24">
          <PageContainer>
            <SectionHeading eyebrow="版本对比" title="版本功能对比" description="根据业务需求选择合适的版本。" inverse />
            <div className="enterprise-comparison-table-wrap mt-12">
              <table className="enterprise-comparison-table">
                <colgroup>
                  <col />
                  <col />
                  <col />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">功能特性</th>
                    {versionColumns.map((column, index) => (
                      <th key={column.title} scope="col" className={`enterprise-comparison-table__edition enterprise-comparison-table__edition--${index}`}>
                        <span className="enterprise-comparison-table__edition-title">{column.title}</span>
                        <span className="enterprise-comparison-table__edition-subtitle">{column.subtitle}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {versionRows.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row">{row.feature}</th>
                      {row.values.map((value, index) => (
                        <td key={`${row.feature}-${index}`} className={`enterprise-comparison-table__edition--${index}`}>
                          <ComparisonValue value={value} commercial={index > 0} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PageContainer>
        </section>

        <section className="site-section">
          <PageContainer>
            <SectionHeading eyebrow="采购流程" title="商用版采购流程" />
            <ol className="mt-10 grid gap-3 md:grid-cols-5">
              {procurementSteps.map((step, index) => (
                <li key={step} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-xs font-semibold text-white">0{index + 1}</span>
                  <span className="text-sm font-medium text-slate-800">{step}</span>
                </li>
              ))}
            </ol>
          </PageContainer>
        </section>

        <section id="contact" className="site-section relative scroll-mt-24 overflow-hidden border-t border-blue-950 bg-slate-950">
          <div className="home-hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="absolute left-1/2 top-0 h-72 w-[760px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" aria-hidden="true" />
          <PageContainer className="relative">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold tracking-[0.16em] text-cyan-300">联系 OpenIM</p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                获取商业版试用
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                通过以下方式联系我们，获取商业版功能介绍、试用安排与版本建议。
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
              {trialContacts.map(({ icon: Icon, ...contact }) => (
                <a
                  key={contact.title}
                  href={contact.href}
                  className="group flex min-h-56 flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/75 px-6 py-7 text-center shadow-[0_24px_64px_-48px_rgba(37,99,235,.9)] transition duration-300 hover:-translate-y-1 hover:border-blue-500/70 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-950"
                  aria-label={`${contact.title}：${contact.value}`}
                >
                  <span className={`flex size-12 items-center justify-center rounded-xl ${contact.iconClassName}`}>
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">{contact.title}</h3>
                  <p className="mt-3 break-all text-sm font-medium text-slate-300 transition-colors group-hover:text-white">{contact.value}</p>
                  <p className="mt-2 text-xs text-slate-500">{contact.note}</p>
                </a>
              ))}
            </div>

            <ul className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-slate-400 sm:flex-row sm:gap-8">
              <li className="flex items-center gap-2">
                <Check className="size-4 text-cyan-300" aria-hidden="true" />
                专属版本支持团队
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-cyan-300" aria-hidden="true" />
                完善的企业级功能
              </li>
            </ul>
          </PageContainer>
        </section>
      </main>
      <Footer />
    </div>
  )
}
