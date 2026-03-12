import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"

export function CategoriesSection() {
  return (
    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {/* Social panel */}
      <div className="dark-panel overflow-hidden">
        <div className="section-header-bar px-4 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Facebook
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 p-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-sm font-bold text-zinc-50">
              f
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-200">Ragnarok Online</p>
              <p className="text-[10px] text-zinc-500">Official Page</p>
            </div>
          </div>
          <Link
            href="#"
            className="flex items-center gap-1 text-xs text-blue-400 hover:underline"
          >
            <ExternalLink className="h-3 w-3" />
            Follow on Facebook
          </Link>
        </div>
      </div>

      {/* Wallpapers / LUNA panel */}
      <div className="dark-panel overflow-hidden">
        <div className="section-header-bar px-4 py-2 text-center">
          <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
            Meet LUNA
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          <Link href="#" className="group flex flex-col items-center gap-1">
            <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-zinc-600/50 bg-zinc-800/50">
              <Image
                src="/images/luna-warrior.png"
                alt="LUNA - Warrior"
                fill
                className="object-contain p-1 transition-transform group-hover:scale-105"
              />
            </div>
            <span className="text-[9px] text-zinc-400">Warrior</span>
          </Link>
          <Link href="#" className="group flex flex-col items-center gap-1">
            <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-zinc-600/50 bg-zinc-800/50">
              <Image
                src="/images/luna-mage.png"
                alt="LUNA - Mage"
                fill
                className="object-contain p-1 transition-transform group-hover:scale-105"
              />
            </div>
            <span className="text-[9px] text-zinc-400">Mage</span>
          </Link>
          <Link href="#" className="group flex flex-col items-center gap-1">
            <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-zinc-600/50 bg-zinc-800/50">
              <Image
                src="/images/luna-royal.png"
                alt="LUNA - Royal"
                fill
                className="object-contain p-1 transition-transform group-hover:scale-105"
              />
            </div>
            <span className="text-[9px] text-zinc-400">Royal</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
