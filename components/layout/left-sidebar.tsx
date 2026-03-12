"use client"

import Link from "next/link"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface NavSection {
  title: string
  links: { label: string; href: string; highlight?: boolean }[]
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: "News",
    links: [
      { label: "News", href: "/#news" },
      { label: "Updates", href: "/#news" },
      { label: "Events", href: "/#news" },
    ],
  },
  {
    title: "Game Guide",
    links: [
      { label: "Storyline", href: "#" },
      { label: "How to Play", href: "#" },
      { label: "Features", href: "#" },
      { label: "Classes & Skills", href: "#" },
      { label: "VIP Package", href: "#", highlight: true },
      { label: "Value Added Service", href: "#" },
    ],
  },
  {
    title: "Kafra Shop",
    links: [
      { label: "Kafra Shop Guide", href: "/shop" },
      { label: "Item List", href: "/shop" },
      { label: "Purchase Points", href: "/shop" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Forums", href: "#" },
      { label: "Fansites", href: "#" },
      { label: "Hall of Honor", href: "#" },
    ],
  },
  {
    title: "Download",
    links: [
      { label: "Game Download", href: "#" },
      { label: "Wallpapers", href: "#" },
      { label: "Multimedia", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Knowledge Base", href: "#" },
    ],
  },
]

export function LeftSidebar() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(NAV_SECTIONS.map((s) => [s.title, true]))
  )

  const toggle = (title: string) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  return (
    <aside className="w-full lg:w-48 shrink-0">
      {/* Home button */}
      <Link
        href="/"
        className="metallic-tab mb-1 flex items-center justify-center py-2 text-xs font-bold uppercase tracking-wider text-zinc-100"
      >
        Home
      </Link>

      {/* Sections */}
      {NAV_SECTIONS.map((section) => (
        <div key={section.title} className="mb-1">
          {/* Section header - metallic tab */}
          <button
            onClick={() => toggle(section.title)}
            className="metallic-tab flex w-full items-center justify-between px-3 py-2 text-xs font-bold uppercase tracking-wider text-zinc-100"
          >
            <span>{section.title}</span>
            {expanded[section.title] ? (
              <ChevronUp className="h-3 w-3 text-zinc-300" />
            ) : (
              <ChevronDown className="h-3 w-3 text-zinc-300" />
            )}
          </button>

          {/* Links */}
          {expanded[section.title] && (
            <div className="flex flex-col gap-px bg-zinc-700/50 px-0.5 pb-1">
              {section.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`block bg-zinc-800/80 px-3 py-1.5 text-center text-xs transition-colors hover:bg-zinc-700/80 ${
                    link.highlight
                      ? "font-bold text-red-400 hover:text-red-300"
                      : "text-zinc-300 hover:text-zinc-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  )
}
