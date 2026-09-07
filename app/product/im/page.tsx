import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Check } from "lucide-react"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FinalCta, PageContainer, SectionHeading } from "@/components/marketing"
import { Button } from "@/components/ui/button"
import { createPageMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const metadata = createPageMetadata({
  title: "企业即时通讯 IM：单聊、群聊与多端同步",
  description: "OpenIM 企业即时通讯提供单聊、群聊、多类型消息、会话管理、多端同步、组织通讯录及群组权限能力。",
  path: "/product/im",
  keywords: ["企业即时通讯", "即时通讯 IM", "私有化 IM", "单聊群聊", "多端消息同步", "组织通讯录"],
  image: "/images/im-hero-enterprise-desktop.png",
  imageAlt: "OpenIM 企业即时通讯客户端",
})

// TODO(trial): 当前项目只有商业版试用申请区域，后续替换为独立的 IM 免费试用地址。
const trialHref = "/enterprise#contact"

type ScreenshotFrameProps = {
  src: string
  alt: string
  width: number
  height: number
  label?: string
  priority?: boolean
  className?: string
  imageClassName?: string
  sizes?: string
}

function ScreenshotFrame({
  src,
  alt,
  width,
  height,
  label,
  priority = false,
  className,
  imageClassName,
  sizes = "(min-width: 1024px) 58vw, calc(100vw - 40px)",
}: ScreenshotFrameProps) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div className="overflow-hidden rounded-2xl border border-blue-800/80 bg-[#030817] p-2 shadow-[0_28px_80px_-48px_rgba(37,99,235,.8)] transition duration-300 hover:-translate-y-1 hover:border-blue-600/80">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={cn("h-auto w-full rounded-xl object-contain", imageClassName)}
        />
      </div>
      {label && <figcaption className="mt-3 text-center text-sm text-slate-400">{label}</figcaption>}
    </figure>
  )
}

function CapabilityList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex min-h-11 items-start gap-3 border-b border-slate-800 pb-3 text-sm leading-6 text-slate-200">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-cyan-300">
            <Check className="size-3" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

function ImFeatureSection({
  id,
  eyebrow,
  title,
  description,
  features,
  mediaSide = "right",
  tone = "base",
  children,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
  features: readonly string[]
  mediaSide?: "left" | "right"
  tone?: "base" | "raised"
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        "site-section scroll-mt-24 border-t border-blue-950/80",
        tone === "base" ? "bg-slate-950" : "bg-[#06101f]",
      )}
    >
      <PageContainer className="grid items-center gap-10 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:gap-16">
        <div className={cn("min-w-0", mediaSide === "left" && "lg:order-2")}>
          <SectionHeading inverse eyebrow={eyebrow} title={title} description={description} />
          <CapabilityList items={features} />
        </div>
        <div className={cn("min-w-0", mediaSide === "left" && "lg:order-1")}>{children}</div>
      </PageContainer>
    </section>
  )
}

export default function ImProductPage() {
  return (
    <div className="im-product-page min-h-screen bg-slate-950">
      <Header variant="home" />
      <main className="pt-[72px]">
        <section className="home-hero-section relative overflow-hidden border-b border-blue-950/80">
          <div className="home-hero-grid absolute inset-0" aria-hidden="true" />
          <div className="home-hero-glow absolute inset-0" aria-hidden="true" />
          <PageContainer className="relative grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:py-20">
            <div className="animate-rise-in min-w-0">
              <p className="inline-flex items-center gap-3 text-sm font-medium text-blue-100">
                <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
                OpenIM 即时通讯
              </p>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl lg:text-[64px]">
                企业即时通讯
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75 sm:text-lg">
                提供单聊、群聊、消息、会话、搜索、组织通讯录和群组管理能力，满足企业内部沟通和组织化管理需求。
              </p>
              <div className="mt-9">
                <Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-7 text-white">
                  <Link href={trialHref}>免费试用</Link>
                </Button>
              </div>
            </div>

            <div className="animate-rise-in animation-delay-150 relative min-w-0 pb-5 sm:pb-12">
              <Image
                src="/images/im-hero-enterprise-desktop.png"
                alt="OpenIM PC 客户端群聊与会话列表界面"
                width={1322}
                height={1001}
                priority
                sizes="(min-width: 1024px) 58vw, calc(100vw - 40px)"
                className="h-auto w-full object-contain drop-shadow-[0_28px_64px_rgba(37,99,235,.24)]"
              />
              <div className="absolute -bottom-2 right-4 hidden w-[24%] sm:block lg:right-7">
                <Image
                  src="/images/im-hero-enterprise-mobile.png"
                  alt="OpenIM 移动端产品设计讨论群界面"
                  width={673}
                  height={1406}
                  priority
                  sizes="(min-width: 1024px) 14vw, 22vw"
                  className="h-auto w-full object-contain drop-shadow-[0_24px_44px_rgba(37,99,235,.3)]"
                />
              </div>
            </div>
          </PageContainer>
        </section>

        <ImFeatureSection
          id="single-and-group-chat"
          eyebrow="单聊与群聊"
          title="支持企业单聊与群聊沟通"
          description="支持成员之间的一对一沟通和多人群组交流，覆盖企业内部协作、项目讨论和团队沟通场景。"
          features={["一对一消息与在线状态", "历史消息与文件发送", "多人群组与群消息", "群成员列表与群公告"]}
          tone="raised"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <ScreenshotFrame src="/images/admin-panel-4.png" alt="OpenIM PC 客户端单聊页面" width={1481} height={1062} label="单聊页面" sizes="(min-width: 1024px) 29vw, calc(100vw - 40px)" />
            <ScreenshotFrame src="/images/admin-panel-5.png" alt="OpenIM PC 客户端群聊页面" width={1448} height={1086} label="群聊页面" sizes="(min-width: 1024px) 29vw, calc(100vw - 40px)" />
          </div>
        </ImFeatureSection>

        <ImFeatureSection
          id="message-types"
          eyebrow="消息类型"
          title="满足日常沟通的多种消息类型"
          description="支持企业沟通中常用的消息形式，并可根据业务需要扩展自定义消息。"
          features={["文本、图片、语音与视频消息", "文件、名片与自定义消息", "消息引用、转发与复制", "撤回、删除与已读状态"]}
          mediaSide="left"
        >
          <div className="mx-auto grid max-w-[620px] grid-cols-2 gap-4 sm:gap-6">
            <ScreenshotFrame src="/images/single-chat-1.png" alt="OpenIM 移动端名片、语音和图片消息" width={863} height={1822} sizes="(min-width: 1024px) 25vw, 45vw" />
            <ScreenshotFrame src="/images/single-chat-2.png" alt="OpenIM 移动端文本、引用和语音消息" width={863} height={1822} sizes="(min-width: 1024px) 25vw, 45vw" />
          </div>
        </ImFeatureSection>

        <ImFeatureSection
          id="conversation-history"
          eyebrow="会话与历史"
          title="统一管理会话与历史消息"
          description="通过会话列表集中查看最近沟通内容，并快速管理重要会话和消息记录。"
          features={["会话列表与最近消息", "未读数量与已读状态", "会话置顶与免打扰", "历史消息持续加载"]}
          tone="raised"
        >
          <ScreenshotFrame src="/images/admin-panel-2.png" alt="OpenIM 会话列表、未读状态与消息已读详情" width={1448} height={1086} />
        </ImFeatureSection>

        <ImFeatureSection
          id="multi-device-sync"
          eyebrow="多端同步"
          title="保持多端消息与会话同步"
          description="支持 PC、Web 和移动端之间同步消息与会话状态，让用户在不同设备间连续沟通。"
          features={["PC 客户端与 Web 端", "iOS 与 Android", "消息与会话状态同步", "已读状态与历史消息同步"]}
          mediaSide="left"
        >
          <div className="relative mx-auto max-w-[760px] pb-5 sm:pb-20">
            <ScreenshotFrame src="/images/home-hero.png" alt="OpenIM PC 客户端会话与聊天界面" width={1448} height={1086} />
            <div className="mt-4 grid grid-cols-2 gap-4 px-6 sm:absolute sm:-bottom-2 sm:right-5 sm:mt-0 sm:w-[44%] sm:px-0">
              <ScreenshotFrame src="/images/single-chat-2.png" alt="OpenIM iOS 单聊界面" width={863} height={1822} sizes="(min-width: 1024px) 12vw, 38vw" />
              <ScreenshotFrame src="/images/group-chat-1.png" alt="OpenIM Android 群聊界面" width={863} height={1822} sizes="(min-width: 1024px) 12vw, 38vw" />
            </div>
          </div>
        </ImFeatureSection>

        <ImFeatureSection
          id="message-search"
          eyebrow="消息搜索"
          title="快速查找联系人、会话与历史消息"
          description="通过搜索快速定位联系人、群组、会话和聊天内容，减少信息查找成本。"
          features={["联系人搜索", "群组与会话搜索", "聊天记录关键词搜索", "图片、视频与文件分类查找"]}
          tone="raised"
        >
          {/* TODO(product-screenshot): 业务方补充包含联系人、群组和消息结果分类的完整搜索结果页截图。 */}
          <ScreenshotFrame
            src="/images/group-chat-2.png"
            alt="OpenIM 群聊设置中的聊天内容搜索入口"
            width={863}
            height={1822}
            className="mx-auto max-w-[390px]"
            sizes="(min-width: 1024px) 31vw, calc(100vw - 40px)"
          />
        </ImFeatureSection>

        <ImFeatureSection
          id="organization-contacts"
          eyebrow="组织通讯录"
          title="按照企业组织架构管理通讯录"
          description="按照企业部门和组织层级维护成员关系，帮助员工快速找到组织成员并发起沟通。"
          features={["多级部门与组织层级", "部门成员列表", "组织通讯录同步", "快速发起单聊"]}
          mediaSide="left"
        >
          <ScreenshotFrame src="/images/admin-panel-6.png" alt="OpenIM 客户端组织通讯录、部门树与成员列表" width={1509} height={1042} />
        </ImFeatureSection>

        <ImFeatureSection
          id="group-permissions"
          eyebrow="群组与通讯权限"
          title="灵活管理群组与通讯权限"
          description="根据企业组织和管理要求，对群成员、群组规则和成员通讯范围进行统一控制。"
          features={["群成员与群主管理", "成员加入与退出", "群公告与群资料", "全员禁言与成员禁言", "通讯录可见范围", "成员联系与发消息权限"]}
          tone="raised"
        >
          {/* TODO(product-screenshot): 业务方补充企业通讯范围与成员联系权限配置页截图。 */}
          <div className="mx-auto grid max-w-[620px] grid-cols-2 gap-4 sm:gap-6">
            <ScreenshotFrame src="/images/group-chat-2.png" alt="OpenIM 群成员、群资料和群聊设置页面" width={863} height={1822} sizes="(min-width: 1024px) 25vw, 45vw" />
            <ScreenshotFrame src="/images/group-chat-1.png" alt="OpenIM 群公告、成员变更和全员禁言记录" width={863} height={1822} sizes="(min-width: 1024px) 25vw, 45vw" />
          </div>
        </ImFeatureSection>
      </main>

      <FinalCta
        headingLead="免费体验"
        title="OpenIM 即时通讯"
        description="体验单聊、群聊、消息、会话、通讯录和群组管理等即时通讯能力。"
        primaryAction={{ label: "免费试用", href: trialHref }}
        secondaryActions={[]}
      />
      <Footer />
    </div>
  )
}
