"use client"

import Image from "next/image"
import Link from "next/link"
import { BookOpen, ChevronDown, Code2, GraduationCap, Menu, MessageCircle, Video, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { developerNavItems, navItems, productNavItems } from "@/lib/site-data"

const productIcons = {
  "/product/im": MessageCircle,
  "/product/audio-video": Video,
} as const

const developerIcons = {
  "https://docs.openim.io/zh-Hans/": BookOpen,
  "/sdk": Code2,
  "/resources": GraduationCap,
} as const

export function Header({ variant = "default" }: { variant?: "default" | "home" }) {
  const isHome = variant === "home"
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileProductOpen, setMobileProductOpen] = useState(false)
  const [mobileDeveloperOpen, setMobileDeveloperOpen] = useState(false)
  const [desktopProductOpen, setDesktopProductOpen] = useState(false)
  const [desktopDeveloperOpen, setDesktopDeveloperOpen] = useState(false)

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href)
  const closeMobileNavigation = () => {
    setMobileOpen(false)
    setMobileProductOpen(false)
    setMobileDeveloperOpen(false)
  }

  useEffect(() => {
    setMobileOpen(false)
    setMobileProductOpen(false)
    setMobileDeveloperOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return

      setMobileOpen(false)
      setMobileProductOpen(false)
      setMobileDeveloperOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [mobileOpen])

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl ${isHome ? "home-site-header" : ""}`}>
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center px-5 sm:px-8 lg:px-10" aria-label="主导航">
        <Link href="/" className="home-site-logo flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50">
          <Image src="/images/openim-logo.png" alt="OpenIM" width={34} height={34} className="size-8 object-contain" />
          <span className="text-lg font-semibold tracking-[-0.03em] text-slate-950 sm:text-xl">OpenIM</span>
        </Link>

        <div className="hidden h-full min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href)

            if (item.href === "/product") {
              return (
                <div
                  key={item.label}
                  className="group relative flex h-full shrink-0 items-center"
                  onMouseEnter={() => {
                    setDesktopProductOpen(true)
                    setDesktopDeveloperOpen(false)
                  }}
                  onMouseLeave={() => setDesktopProductOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) setDesktopProductOpen(false)
                  }}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={desktopProductOpen}
                    onClick={() => {
                      setDesktopProductOpen((open) => !open)
                      setDesktopDeveloperOpen(false)
                    }}
                    className={`home-site-link relative flex h-full items-center gap-1 whitespace-nowrap px-2.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 xl:px-3.5 ${active ? "text-primary" : "text-slate-600 hover:text-slate-950"}`}
                  >
                    <span className="relative flex h-full items-center">
                      {item.label}
                      {active && <span aria-hidden="true" className="home-site-active-indicator absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-primary" />}
                    </span>
                    <ChevronDown className={`size-4 text-slate-500 transition-transform duration-200 ${desktopProductOpen ? "rotate-180" : ""}`} />
                  </button>

                  <div className={`absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-2 transition duration-150 ${desktopProductOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"}`}>
                    <div role="menu" aria-label="产品" className="home-site-dropdown rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,.35)]">
                      {productNavItems.map((product) => {
                        const Icon = productIcons[product.href]
                        return (
                          <Link
                            key={product.href}
                            href={product.href}
                            role="menuitem"
                            onClick={() => setDesktopProductOpen(false)}
                            className="flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                          >
                            <span className="home-product-icon mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl"><Icon className="size-5" strokeWidth={2.4} /></span>
                            <span><strong className="block text-sm font-semibold text-slate-950">{product.label}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{product.description}</span></span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            if (item.href === "/developer") {
              const developerActive = pathname.startsWith("/sdk") || pathname.startsWith("/resources")

              return (
                <div
                  key={item.label}
                  className="group relative flex h-full shrink-0 items-center"
                  onMouseEnter={() => {
                    setDesktopDeveloperOpen(true)
                    setDesktopProductOpen(false)
                  }}
                  onMouseLeave={() => setDesktopDeveloperOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) setDesktopDeveloperOpen(false)
                  }}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={desktopDeveloperOpen}
                    onClick={() => {
                      setDesktopDeveloperOpen((open) => !open)
                      setDesktopProductOpen(false)
                    }}
                    className={`home-site-link relative flex h-full items-center gap-1 whitespace-nowrap px-2.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 xl:px-3.5 ${developerActive ? "text-primary" : "text-slate-600 hover:text-slate-950"}`}
                  >
                    <span className="relative flex h-full items-center">
                      {item.label}
                      {developerActive && <span aria-hidden="true" className="home-site-active-indicator absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-primary" />}
                    </span>
                    <ChevronDown className={`size-4 text-slate-500 transition-transform duration-200 ${desktopDeveloperOpen ? "rotate-180" : ""}`} />
                  </button>

                  <div className={`absolute right-0 top-full w-[340px] pt-2 transition duration-150 ${desktopDeveloperOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"}`}>
                    <div role="menu" aria-label="开发者" className="home-site-dropdown rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,.35)]">
                      {developerNavItems.map((developerItem) => {
                        const Icon = developerIcons[developerItem.href]
                        return (
                          <Link
                            key={developerItem.href}
                            href={developerItem.href}
                            target={developerItem.external ? "_blank" : undefined}
                            rel={developerItem.external ? "noopener noreferrer" : undefined}
                            role="menuitem"
                            onClick={() => setDesktopDeveloperOpen(false)}
                            className="flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                          >
                            <span className="home-product-icon mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl"><Icon className="size-5" strokeWidth={2.4} /></span>
                            <span><strong className="block text-sm font-semibold text-slate-950">{developerItem.label}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{developerItem.description}</span></span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`home-site-link relative flex h-full shrink-0 items-center whitespace-nowrap px-2.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 xl:px-3.5 ${active ? "text-primary" : "text-slate-600 hover:text-slate-950"}`}
              >
                <span className="relative flex h-full items-center">
                  {item.label}
                  {active && <span aria-hidden="true" className="home-site-active-indicator absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-primary" />}
                </span>
              </Link>
            )
          })}
        </div>

        <div className="ml-auto hidden shrink-0 lg:block">
          <Button asChild className={`h-10 rounded-lg bg-slate-950 px-5 text-[15px] text-white hover:bg-slate-800 ${isHome ? "home-site-cta" : ""}`}>
            <Link href="/enterprise#contact">免费试用</Link>
          </Button>
        </div>

        <button type="button" className={`ml-auto flex size-11 items-center justify-center rounded-lg text-slate-700 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 lg:hidden ${isHome ? "home-site-toggle" : ""}`} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((open) => {
          if (open) {
            setMobileProductOpen(false)
            setMobileDeveloperOpen(false)
          }
          return !open
        })}>
          <span className="sr-only">{mobileOpen ? "关闭菜单" : "打开菜单"}</span>
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" aria-label="移动导航" className={`site-mobile-navigation border-t border-slate-200 bg-white px-5 pb-5 pt-3 lg:hidden ${isHome ? "home-site-mobile-menu" : ""}`}>
          <div className="space-y-1">
            {navItems.map((item) => {
              const active = isActive(item.href)

              if (item.href === "/product") {
                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={mobileProductOpen}
                      aria-controls="mobile-product-navigation"
                      onClick={() => {
                        setMobileProductOpen((open) => !open)
                        setMobileDeveloperOpen(false)
                      }}
                      className={`home-site-mobile-link relative flex w-full items-center justify-between py-3 pl-4 pr-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${active ? "text-primary" : "text-slate-700 hover:text-slate-950"}`}
                    >
                      {active && <span aria-hidden="true" className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
                      {item.label}
                      <ChevronDown className={`size-5 text-slate-500 transition-transform duration-200 ${mobileProductOpen ? "rotate-180" : ""}`} />
                    </button>
                    {mobileProductOpen && (
                      <div id="mobile-product-navigation" className="ml-4 border-l border-slate-200 py-1 pl-4">
                        {productNavItems.map((product) => (
                          <Link key={product.href} href={product.href} onClick={closeMobileNavigation} className="block rounded-lg px-3 py-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50">
                            <strong className="block text-sm font-semibold text-slate-900">{product.label}</strong>
                            <span className="mt-1 block text-xs leading-5 text-slate-500">{product.description}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              if (item.href === "/developer") {
                const developerActive = pathname.startsWith("/sdk") || pathname.startsWith("/resources")

                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      aria-expanded={mobileDeveloperOpen}
                      aria-controls="mobile-developer-navigation"
                      onClick={() => {
                        setMobileDeveloperOpen((open) => !open)
                        setMobileProductOpen(false)
                      }}
                      className={`home-site-mobile-link relative flex w-full items-center justify-between py-3 pl-4 pr-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${developerActive ? "text-primary" : "text-slate-700 hover:text-slate-950"}`}
                    >
                      {developerActive && <span aria-hidden="true" className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
                      {item.label}
                      <ChevronDown className={`size-5 text-slate-500 transition-transform duration-200 ${mobileDeveloperOpen ? "rotate-180" : ""}`} />
                    </button>
                    {mobileDeveloperOpen && (
                      <div id="mobile-developer-navigation" className="ml-4 border-l border-slate-200 py-1 pl-4">
                        {developerNavItems.map((developerItem) => (
                          <Link
                            key={developerItem.href}
                            href={developerItem.href}
                            target={developerItem.external ? "_blank" : undefined}
                            rel={developerItem.external ? "noopener noreferrer" : undefined}
                            onClick={closeMobileNavigation}
                            className="block rounded-lg px-3 py-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                          >
                            <strong className="block text-sm font-semibold text-slate-900">{developerItem.label}</strong>
                            <span className="mt-1 block text-xs leading-5 text-slate-500">{developerItem.description}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMobileNavigation}
                  className={`home-site-mobile-link relative block py-3 pl-4 pr-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${active ? "text-primary" : "text-slate-700 hover:text-slate-950"}`}
                >
                  {active && <span aria-hidden="true" className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
                  {item.label}
                </Link>
              )
            })}
          </div>
          <Button asChild className={`mt-3 h-11 w-full rounded-lg bg-slate-950 text-white hover:bg-slate-800 ${isHome ? "home-site-mobile-cta" : ""}`}>
            <Link href="/enterprise#contact" onClick={closeMobileNavigation}>免费试用</Link>
          </Button>
        </div>
      )}
    </header>
  )
}
