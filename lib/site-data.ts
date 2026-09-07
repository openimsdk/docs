export type SiteLink = {
  label: string
  href: string
}

export const navItems: SiteLink[] = [
  { label: "首页", href: "/" },
  { label: "产品", href: "/product" },
  { label: "国产化", href: "/localization" },
  { label: "开源社区", href: "/community" },
  { label: "商业版", href: "/enterprise" },
  { label: "开发者", href: "/developer" },
]

export const productNavItems = [
  {
    label: "即时通讯",
    href: "/product/im",
    description: "消息、会话、组织通讯录与群组管理",
  },
  {
    label: "音视频通话",
    href: "/product/audio-video",
    description: "音视频通话、会议与屏幕共享",
  },
] as const

export const developerNavItems = [
  {
    label: "文档",
    href: "https://docs.openim.io/zh-Hans/",
    description: "开发指南、API 与部署文档",
    external: true,
  },
  {
    label: "SDK",
    href: "/sdk",
    description: "多端 SDK 与开放接口",
    external: false,
  },
  {
    label: "教程",
    href: "/resources",
    description: "视频、文章与集成实践",
    external: false,
  },
] as const

export type VersionValue = boolean | "完整界面" | "可选择" | "基础" | "深度优化"

export const versionColumns = [
  { title: "开源IM SDK", subtitle: "免费" },
  { title: "商业基础版", subtitle: "企业授权" },
  { title: "商业高级版", subtitle: "企业定制" },
] as const

export const versionRows: Array<{
  feature: string
  values: [VersionValue, VersionValue, VersionValue]
}> = [
  { feature: "IM SDK", values: [true, true, true] },
  { feature: "服务端", values: [true, true, true] },
  { feature: "客户端界面", values: [false, "完整界面", "完整界面"] },
  { feature: "私有化部署", values: [true, true, true] },
  { feature: "国产化支持", values: [false, true, true] },
  { feature: "多人音视频通话", values: ["可选择", "可选择", "可选择"] },
  { feature: "视频会议", values: [false, false, true] },
  { feature: "高可用集群", values: [false, false, true] },
  { feature: "K8s 部署支持", values: [false, false, true] },
  { feature: "性能优化", values: ["基础", "基础", "深度优化"] },
]
