import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function PageContainer({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("site-container min-w-0", className)}>{children}</div>
}

export function ReferenceHero({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string
  title: string
  description: string
  actions: ReactNode
}) {
  return (
    <section className="reference-inner-hero relative overflow-hidden">
      <div className="home-hero-grid absolute inset-0" aria-hidden="true" />
      <div className="home-hero-glow absolute inset-0" aria-hidden="true" />
      <PageContainer className="site-hero-content relative flex min-h-[520px] items-center justify-center text-center sm:min-h-[600px]">
        <div className="animate-rise-in max-w-4xl">
          <p className="home-hero-eyebrow mx-auto inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-blue-100">
            <span className="flex size-5 items-center justify-center rounded-md bg-blue-500/70 text-white"><ArrowRight className="size-3.5" /></span>
            {eyebrow}
          </p>
          <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.05em] text-white sm:text-6xl lg:text-[68px]">{title}</h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-blue-100/75 sm:text-lg">{description}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">{actions}</div>
        </div>
      </PageContainer>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
  className,
  titleClassName,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  inverse?: boolean
  className?: string
  titleClassName?: string
}) {
  return (
    <div className={cn("section-heading max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("section-heading__eyebrow text-sm font-semibold tracking-[0.16em] text-primary", inverse && "text-cyan-300")}>{eyebrow}</p>
      )}
      <h2 className={cn("text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl", inverse && "text-white", titleClassName)}>{title}</h2>
      {description && (
        <p className={cn("section-heading__description text-base leading-8 text-slate-600 sm:text-lg", inverse && "text-slate-300")}>{description}</p>
      )}
    </div>
  )
}

export function FeatureList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
          <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-primary">
            <Check className="size-3" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export type FinalCtaAction = {
  label: string
  href: string
  external?: boolean
}

function FinalCtaLink({
  action,
  className,
  children,
}: {
  action: FinalCtaAction
  className: string
  children: ReactNode
}) {
  const opensNewTab = action.external ?? action.href.startsWith("http")

  if (action.href.startsWith("/") || action.href.startsWith("#")) {
    return <Link href={action.href} className={className}>{children}</Link>
  }

  return (
    <a
      href={action.href}
      className={className}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  )
}

export function FinalCta({
  title = "申请产品演示",
  description = "提供用户规模、部署环境和客户端需求，获取版本建议与部署方案。",
  headingLead = "与 OpenIM 一起构建",
  primaryAction = { label: "免费试用", href: "/enterprise#contact" },
  secondaryActions = [
    { label: "联系商务", href: "mailto:contact@openim.io?subject=OpenIM%20商务咨询" },
    { label: "开发文档", href: "https://docs.openim.io/zh", external: true },
  ],
  id,
}: {
  title?: string
  description?: string
  headingLead?: string
  primaryAction?: FinalCtaAction
  secondaryActions?: readonly FinalCtaAction[]
  id?: string
}) {
  return (
    <section id={id} className="final-cta home-screen-section">
      <div className="final-cta__glow" aria-hidden="true" />
      <div className="final-cta__orbit final-cta__orbit--outer" aria-hidden="true" />
      <div className="final-cta__orbit final-cta__orbit--middle" aria-hidden="true" />
      <div className="final-cta__orbit final-cta__orbit--inner" aria-hidden="true" />
      <PageContainer className="final-cta__content">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="final-cta__title">
            <span>{headingLead}</span>
            <span className="final-cta__title-accent">{title}</span>
          </h2>
          <p className="final-cta__description">{description}</p>
          <div className="final-cta__actions" aria-label="页面操作">
            {[primaryAction, ...secondaryActions].map((action, index) => (
              <FinalCtaLink
                key={`${action.href}-${action.label}`}
                action={action}
                className={cn("final-cta__button", index === 0 && "final-cta__button--primary")}
              >
                {action.label}
              </FinalCtaLink>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
