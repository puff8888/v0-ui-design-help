"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="relative z-50">
      {/* Top navigation bar - desktop */}
      <div className="hidden items-center justify-center gap-6 py-2 lg:flex">
        <Link
          href="#"
          className="rounded bg-emerald-700 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-50 shadow transition-colors hover:bg-emerald-600"
        >
          Helpful Start Guide
        </Link>
      </div>

      {/* Mobile top bar */}
      <div className="flex items-center justify-between px-4 py-3 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-lg font-bold tracking-wider text-amber-800">
            RAGNAROK ONLINE
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded bg-card text-card-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <nav className="dark-panel absolute inset-x-0 top-full z-50 mx-4 p-4 lg:hidden">
          {[
            { label: "Home", href: "/" },
            { label: "News", href: "/#news" },
            { label: "Kafra Shop", href: "/shop" },
            { label: "Game Guide", href: "#" },
            { label: "Community", href: "#" },
            { label: "Download", href: "#" },
            { label: "Support", href: "#" },
            { label: "Dashboard", href: "/dashboard" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block border-b border-white/10 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
