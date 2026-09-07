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
  title: "企业音视频通话与视频会议",
  description: "OpenIM 提供 1 对 1 语音和视频通话、多人音视频会议、成员管理、权限控制、屏幕共享与会议录制能力。",
  path: "/product/audio-video",
  keywords: ["企业音视频", "视频会议", "语音通话", "视频通话", "多人会议", "RTC"],
  image: "/images/admin-panel-1.png",
  imageAlt: "OpenIM 多人音视频会议界面",
})

// TODO(trial): 当前项目只有商业版试用申请区域，后续替换为独立的音视频通话免费试用地址。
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
      <div className="overflow-hidden rounded-2xl border border-blue-800/70 bg-[#030817] p-2 shadow-[0_30px_90px_-50px_rgba(37,99,235,.95)] transition duration-300 hover:-translate-y-1 hover:border-blue-500/80">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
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
            <Check className="size-3" aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

function AudioVideoFeatureSection({
  id,
  eyebrow,
  title,
  description,
  features,
  mediaSide = "right",
  children,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
  features: readonly string[]
  mediaSide?: "left" | "right"
  children: ReactNode
}) {
  return (
    <section id={id} className="site-section scroll-mt-24 border-t border-blue-950/80">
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

export default function AudioVideoProductPage() {
  return (
    <div className="reference-site-page min-h-screen bg-black">
      <Header variant="home" />
      <main className="pt-[72px]">
        <section className="home-hero-section relative overflow-hidden border-b border-blue-950/80">
          <div className="home-hero-grid absolute inset-0" aria-hidden="true" />
          <div className="home-hero-glow absolute inset-0" aria-hidden="true" />
          <PageContainer className="relative grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:py-20">
            <div className="animate-rise-in min-w-0">
              <p className="inline-flex items-center gap-3 text-sm font-medium text-blue-100">
                <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
                OpenIM 音视频通话
              </p>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl lg:text-[64px]">
                企业音视频通话与会议
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75 sm:text-lg">
                支持 1 对 1 语音与视频通话、1 对多和多对多音视频通话，并提供成员管理、权限控制、屏幕共享与会议录制。
              </p>
              <div className="mt-9">
                <Button size="lg" asChild className="home-hero-primary h-12 rounded-xl px-7 text-white">
                  <Link href={trialHref}>免费试用</Link>
                </Button>
              </div>
            </div>

            <div className="animate-rise-in animation-delay-150 min-w-0">
              <ScreenshotFrame
                src="/images/admin-panel-1.png"
                alt="OpenIM 多人视频会议画廊视图、成员列表与会议控制栏"
                width={1448}
                height={1086}
                priority
                label="多人视频会议与成员控制"
              />
            </div>
          </PageContainer>
        </section>

        <AudioVideoFeatureSection
          id="one-to-one-audio"
          eyebrow="1 对 1 语音通话"
          title="支持 1 对 1 语音通话"
          description="在单聊中直接发起语音通话，适用于企业内部实时沟通、协作确认和快速联系。"
          features={["单聊中发起语音通话", "来电接听与挂断", "麦克风与扬声器控制", "通话状态与时长显示"]}
        >
          <div className="audio-call-pair-visual">
            <Image
              src="/images/audio-call-pair-cutout.png"
              alt="OpenIM 移动端 1 对 1 语音来电与通话中界面"
              width={1131}
              height={993}
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 48vw, calc(100vw - 40px)"
              className="h-auto w-full object-contain"
            />
          </div>
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="one-to-one-video"
          eyebrow="1 对 1 视频通话"
          title="支持 1 对 1 视频通话"
          description="支持在单聊场景中发起面对面视频通话，帮助用户进行更直观的远程沟通。"
          features={["单聊中发起视频通话", "主画面与本地预览", "摄像头和麦克风开关", "扬声器切换与挂断操作"]}
          mediaSide="left"
        >
          <ScreenshotFrame
            src="/images/one-to-one-video-call-desktop.png"
            alt="OpenIM 桌面端单聊与 1 对 1 视频通话界面"
            width={1448}
            height={1086}
            label="单聊中的 1 对 1 视频通话"
          />
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="multi-party-communication"
          eyebrow="多人音视频通话"
          title="支持 1 对多与多对多音视频通话"
          description="从团队沟通扩展到多人实时交流，满足小组讨论、部门沟通和项目协作场景。"
          features={["1 对多语音与视频沟通", "多对多语音与视频沟通", "多人画面与参会人展示", "成员加入、互动与退出状态"]}
        >
          <ScreenshotFrame
            src="/images/multi-party-meeting-interface.png"
            alt="OpenIM 多人视频会议主画面、参会人列表与会议控制栏"
            width={1309}
            height={864}
            label="多人会议画面与参会人状态"
          />
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="video-conferencing"
          eyebrow="视频会议"
          title="提供完整的视频会议能力"
          description="支持企业会议场景中的多人参会、会议组织和主持控制，满足远程会议与协作需求。"
          features={["创建或加入会议", "多人参会与会议标题", "会议时长与成员状态", "画廊视图与会议控制栏"]}
          mediaSide="left"
        >
          <ScreenshotFrame
            src="/images/group-read.png"
            alt="OpenIM 多人视频会议画廊视图与底部会议控制栏"
            width={1448}
            height={1086}
            label="多人视频会议画廊视图"
          />
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="meeting-member-management"
          eyebrow="成员管理"
          title="统一管理会议成员"
          description="在会议过程中统一查看成员状态，并管理成员加入、退出和会议内角色。"
          features={["参会成员列表", "成员加入与离开状态", "主持人与成员角色区分", "成员静音与邀请入会"]}
        >
          <ScreenshotFrame
            src="/images/admin-panel-1.png"
            alt="OpenIM 视频会议成员管理侧栏、成员状态和邀请入口"
            width={1448}
            height={1086}
            label="主持人查看与管理参会成员"
          />
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="media-permissions"
          eyebrow="权限控制"
          title="灵活控制音视频通话权限"
          description="在会议中控制麦克风、摄像头和成员状态，帮助主持人维护会议秩序。"
          features={["麦克风与摄像头开关", "成员静音状态", "主持人会议控制", "音视频通话状态变更反馈"]}
          mediaSide="left"
        >
          <ScreenshotFrame
            src="/images/rtc-showcase.png"
            alt="OpenIM 视频会议麦克风、摄像头、录制与会议控制界面"
            width={1499}
            height={1049}
            label="会议中的音视频通话与主持控制"
          />
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="screen-sharing-recording"
          eyebrow="共享与录制"
          title="支持屏幕共享与会议录制"
          description="支持会议过程中的内容共享与录制，让演示、协作和会议内容留存更完整。"
          features={["共享桌面或指定窗口", "共享内容在会议中展示", "会议录制与录制状态", "云录制或本地录制入口"]}
        >
          {/* TODO(product-screenshot): 业务方补充正在共享屏幕内容的会议截图；当前截图可验证共享入口与录制状态。 */}
          <ScreenshotFrame
            src="/images/rtc-showcase.png"
            alt="OpenIM 会议控制栏中的屏幕共享入口与录制状态"
            width={1499}
            height={1049}
            label="屏幕共享入口与会议录制状态"
          />
        </AudioVideoFeatureSection>

        <AudioVideoFeatureSection
          id="im-rtc-workflow"
          eyebrow="IM 与 RTC 联动"
          title="从单聊或群聊快速发起通话和会议"
          description="在现有沟通场景中直接发起语音通话、视频通话或多人会议，减少应用间切换。"
          features={["从单聊发起语音通话", "从单聊发起视频通话", "从群聊进入多人会议", "聊天中查看并加入会议"]}
          mediaSide="left"
        >
          <div className="mx-auto grid max-w-[620px] grid-cols-2 gap-4 sm:gap-6">
            <ScreenshotFrame src="/images/single-chat-1.png" alt="OpenIM 单聊页面中的通话入口和加入会议入口" width={863} height={1822} label="单聊通话入口" sizes="(min-width: 1024px) 25vw, 45vw" />
            <ScreenshotFrame src="/images/group-chat-1.png" alt="OpenIM 群聊页面中的多人通话入口与会议相关状态" width={863} height={1822} label="群聊会议入口" sizes="(min-width: 1024px) 25vw, 45vw" />
          </div>
        </AudioVideoFeatureSection>
      </main>

      <FinalCta
        headingLead="免费体验"
        title="OpenIM 音视频通话能力"
        description="体验 1 对 1 语音通话、视频通话、多人会议、成员管理和会议控制等能力。"
        primaryAction={{ label: "免费试用", href: trialHref }}
        secondaryActions={[]}
      />
      <Footer />
    </div>
  )
}
