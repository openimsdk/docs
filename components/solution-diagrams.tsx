import { ArrowDown, ArrowRight, Boxes, Building2, Cloud, Code2, Database, HardDrive, Headphones, Monitor, Network, Server, ShieldCheck, Smartphone, Video, Webhook } from "lucide-react"
import { cn } from "@/lib/utils"

const architectureNodes = [
  { icon: Monitor, label: "企业 IM 客户端", detail: "PC / Web" },
  { icon: Smartphone, label: "移动端客户端", detail: "iOS / Android" },
  { icon: ShieldCheck, label: "管理后台", detail: "组织与系统管理" },
  { icon: Code2, label: "多端 IM SDK", detail: "集成到自有业务" },
]

export function ProductArchitecture({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-8", compact && "p-4 sm:p-5")}>
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">OpenIM 产品组成</p>
          <p className="mt-2 text-sm text-slate-500">客户端、服务端与开放组件</p>
        </div>
        <div className="hidden rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-500 sm:block">可私有化部署</div>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        {architectureNodes.map(({ icon: Icon, label, detail }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <Icon className="size-5 text-primary" />
            <p className="mt-4 text-sm font-semibold text-slate-900">{label}</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
          </div>
        ))}
      </div>
      <div className="my-4 flex items-center justify-center text-slate-300"><ArrowDown className="size-5" /></div>
      <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
          <div className="flex items-center gap-3"><Server className="size-5 text-blue-700" /><p className="font-semibold text-blue-950">OpenIM Server</p></div>
          <p className="mt-2 text-sm leading-6 text-blue-900/70">消息、用户和群组服务端。</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-blue-800"><span className="rounded-md bg-white/70 px-2 py-1">REST API</span><span className="rounded-md bg-white/70 px-2 py-1">Webhook</span><span className="rounded-md bg-white/70 px-2 py-1">自定义消息</span></div>
        </div>
        <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-5">
          <div className="flex items-center gap-3"><Headphones className="size-5 text-cyan-700" /><p className="font-semibold text-cyan-950">音视频通话服务</p></div>
          <p className="mt-2 text-sm leading-6 text-cyan-900/70">音视频通话与会议按版本交付。</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-cyan-800"><span className="rounded-md bg-white/70 px-2 py-1">通话</span><span className="rounded-md bg-white/70 px-2 py-1">会议</span><span className="rounded-md bg-white/70 px-2 py-1">屏幕共享</span></div>
        </div>
      </div>
      <div className="my-4 flex items-center justify-center text-slate-300"><ArrowDown className="size-5" /></div>
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
        <p className="text-sm font-semibold text-slate-800">企业业务系统</p>
        <p className="mt-1 text-xs text-slate-500">统一身份、组织和业务消息按项目集成</p>
      </div>
    </div>
  )
}

export function DeploymentArchitecture() {
  const layers = [
    { label: "企业应用与业务系统", icon: Building2, color: "border-slate-300 bg-slate-50 text-slate-800" },
    { label: "REST API / Webhook / 自定义消息", icon: Webhook, color: "border-cyan-200 bg-cyan-50 text-cyan-900" },
    { label: "OpenIM Server / 音视频通话服务 / 管理后台", icon: Server, color: "border-blue-200 bg-blue-50 text-blue-950" },
    { label: "企业服务器 / 数据库 / 存储与网络", icon: HardDrive, color: "border-indigo-200 bg-indigo-50 text-indigo-950" },
  ]
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-8">
      <div className="mb-6 flex items-center gap-3"><Network className="size-5 text-primary" /><p className="font-semibold text-slate-950">私有化部署拓扑</p></div>
      <div className="mx-auto max-w-3xl space-y-3">
        {layers.map(({ label, icon: Icon, color }, index) => (
          <div key={label} className="flex items-center gap-4">
            <div className={cn("flex min-h-16 flex-1 items-center gap-3 rounded-xl border px-4 py-3", color)}><Icon className="size-5 shrink-0" /><span className="text-sm font-medium sm:text-base">{label}</span></div>
            {index < layers.length - 1 && <ArrowDown className="hidden size-4 text-slate-300 sm:block" />}
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[{ icon: Database, label: "数据库与缓存" }, { icon: Boxes, label: "消息队列" }, { icon: Cloud, label: "对象存储" }].map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600"><Icon className="size-4 text-slate-400" />{label}</div>)}
      </div>
    </div>
  )
}
