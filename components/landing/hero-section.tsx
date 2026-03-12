import Image from "next/image"
import Link from "next/link"
import { Coins, CreditCard, Crown } from "lucide-react"

const KAFRA_ITEMS = [
  {
    name: "10,000 Zeny",
    icon: Coins,
    href: "/shop/10000-zeny-pack",
  },
  {
    name: "Baphomet Card",
    icon: CreditCard,
    href: "/shop/baphomet-card",
  },
  {
    name: "VIP 30 Days",
    icon: Crown,
    href: "/shop/vip-30-days",
  },
]

export function HeroSection() {
  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      {/* Banner */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm lg:aspect-auto lg:h-40 lg:w-1/2">
        <Image
          src="/images/banner-event.jpg"
          alt="Current event banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Kafra Shop preview */}
      <div className="dark-panel flex-1 overflow-hidden">
        <div className="section-header-bar px-4 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Kafra Shop
          </span>
        </div>
        <div className="flex items-center justify-center gap-4 p-4">
          {KAFRA_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group flex flex-col items-center gap-2"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-zinc-600 bg-zinc-700/60 transition-colors group-hover:border-primary/50 group-hover:bg-zinc-600/60">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="max-w-16 truncate text-center text-[10px] text-zinc-300 group-hover:text-primary">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
