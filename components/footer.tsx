import Image from "next/image"
import Link from "next/link"
import { Github, MessageCircle } from "lucide-react"

const footerGroups = [
  { title: "产品", links: [{ label: "企业即时通讯", href: "/product#enterprise-im" }, { label: "即时通讯 SDK", href: "/sdk" }, { label: "商业版", href: "/enterprise" }] },
  { title: "解决方案", links: [{ label: "私有化部署", href: "/product#private-deployment" }, { label: "国产化适配", href: "/localization" }, { label: "业务系统集成", href: "/product#system-integration" }] },
  { title: "开发者", links: [{ label: "开发文档", href: "https://docs.openim.io/zh" }, { label: "API 文档", href: "https://docs.openim.io/zh/platform-api/overview" }, { label: "GitHub", href: "https://github.com/openimsdk" }] },
  { title: "联系", links: [{ label: "免费试用", href: "/enterprise#contact" }, { label: "商务邮箱", href: "mailto:contact@openim.io" }, { label: "社区支持", href: "/community#open-source" }] },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#02030a]">
      <div className="site-container grid gap-14 py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-20">
        <div className="max-w-md">
          <Link href="/" className="inline-flex items-center gap-3 focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
            <Image src="/images/openim-logo.png" alt="OpenIM" width={42} height={42} className="size-10 object-contain" />
            <span className="text-xl font-semibold text-white">OpenIMSDK</span>
          </Link>
          <p className="mt-5 text-sm leading-7 text-slate-400">
            开源、高性能的即时通讯基础组件与云服务，助力企业快速构建安全可靠的通讯能力。
          </p>
          <div className="mt-6 flex items-center gap-3" aria-label="OpenIM 社区入口">
            <a
              href="https://github.com/openimsdk"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="OpenIM GitHub"
              className="flex size-10 items-center justify-center rounded-md text-slate-500 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Github className="size-5" aria-hidden="true" />
            </a>
            <Link
              href="/community#join-community"
              title="微信社区"
              aria-label="OpenIM 微信社区"
              className="flex size-10 items-center justify-center rounded-md text-slate-500 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-slate-100">{group.title}</h3>
              <ul className="mt-5 space-y-3.5">
                {group.links.map((item) => {
                  const isExternal = item.href.startsWith("http")

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="text-sm text-slate-400 transition-colors hover:text-cyan-300 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="site-container flex flex-col gap-2 border-t border-slate-800 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} OpenIM. All rights reserved.</span>
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cyan-300">
          粤ICP备2026038924号-3
        </a>
      </div>
    </footer>
  )
}
