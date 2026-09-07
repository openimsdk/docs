import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { LocalizationPageContent } from "@/components/localization-page-content"
import { FinalCta } from "@/components/marketing"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "国产化即时通讯与音视频解决方案",
  description: "OpenIM 适配国产 CPU、操作系统、数据库及中间件，覆盖 PC、移动端与服务端国产化即时通讯与音视频系统建设需求。",
  path: "/localization",
  keywords: ["国产化即时通讯", "信创 IM", "麒麟操作系统", "统信 UOS", "国产数据库", "ARM 服务端"],
  image: "/images/localization-hero-technology-stack.png",
  imageAlt: "OpenIM 国产化技术栈适配方案",
})

export default function LocalizationPage() {
  return (
    <div className="reference-site-page localization-page min-h-screen bg-black">
      <Header variant="home" />
      <LocalizationPageContent />
      <FinalCta
        id="localization-contact"
        headingLead="获取适合您的"
        title="国产化适配方案"
        description="提供您的 CPU、操作系统、数据库和客户端环境，我们将协助确认适配范围与实施方案。"
        primaryAction={{ label: "联系我们", href: "mailto:contact@openim.io?subject=OpenIM 国产化咨询" }}
        secondaryActions={[]}
      />
      <Footer />
    </div>
  )
}
