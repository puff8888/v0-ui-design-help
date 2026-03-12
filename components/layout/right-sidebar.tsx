import Link from "next/link"
import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"

export function RightSidebar() {
  return (
    <aside className="hidden w-52 shrink-0 flex-col gap-3 xl:flex">
      {/* Client Download with LUNA mage */}
      <div className="dark-sidebar-panel overflow-hidden">
        <div className="section-header-bar px-3 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Client Download
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3">
          <Image
            src="/images/luna-mage.png"
            alt="LUNA"
            width={120}
            height={140}
            className="h-auto w-24 object-contain drop-shadow-md"
          />
          <Link
            href="#"
            className="w-full rounded bg-primary px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Download
          </Link>
        </div>
      </div>

      {/* Quick Links */}
      <div className="dark-sidebar-panel overflow-hidden">
        <div className="section-header-bar px-3 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Quick Links
          </span>
        </div>
        <div className="flex flex-col gap-1.5 p-3">
          {[
            { label: "Kafra Shop", href: "/shop" },
            { label: "Forums", href: "#" },
            { label: "Purchase Points", href: "/shop" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-1.5 text-xs text-zinc-300 transition-colors hover:text-primary"
            >
              <ExternalLink className="h-3 w-3 text-primary/60" />
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Updates - LUNA warrior */}
      <div className="dark-sidebar-panel overflow-hidden">
        <div className="section-header-bar px-3 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Updates
          </span>
        </div>
        <div className="flex flex-col items-center p-2">
          <Image
            src="/images/luna-warrior.png"
            alt="LUNA - Warrior"
            width={160}
            height={180}
            className="h-auto w-32 object-contain drop-shadow-md"
          />
          <p className="mt-1 text-center text-[10px] text-zinc-400">New Collection Available</p>
        </div>
      </div>

      {/* Events - LUNA royal */}
      <div className="dark-sidebar-panel overflow-hidden">
        <div className="section-header-bar px-3 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Events
          </span>
        </div>
        <div className="flex flex-col items-center p-2">
          <Image
            src="/images/luna-royal.png"
            alt="LUNA - Royal"
            width={160}
            height={180}
            className="h-auto w-32 object-contain drop-shadow-md"
          />
          <p className="mt-1 text-center text-[10px] text-zinc-400">Spring Event 2026</p>
        </div>
      </div>
    </aside>
  )
}
