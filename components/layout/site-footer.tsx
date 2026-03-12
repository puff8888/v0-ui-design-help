import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-6 border-t border-zinc-300/50 bg-zinc-100/80 py-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center">
        {/* Company logos / names */}
        <div className="flex items-center gap-6">
          <span className="text-sm font-bold tracking-wider text-zinc-500">GRAVITY</span>
          <span className="text-xs text-zinc-400">|</span>
          <span className="text-sm font-bold tracking-wider text-zinc-500">WarpPortal</span>
        </div>

        {/* Legal links */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-zinc-500">
          <Link href="#" className="hover:text-zinc-700 hover:underline">Privacy Policy</Link>
          <span>|</span>
          <Link href="#" className="hover:text-zinc-700 hover:underline">User Agreement</Link>
          <span>|</span>
          <Link href="#" className="hover:text-zinc-700 hover:underline">Account Policy</Link>
          <span>|</span>
          <Link href="#" className="hover:text-zinc-700 hover:underline">EULA</Link>
        </div>

        {/* Copyright */}
        <p className="text-[10px] leading-relaxed text-zinc-400">
          Ragnarok Online and all related content are trademarks of Gravity Co., Ltd. & Lee Myoungjin. All rights reserved.
        </p>

        {/* Rating badge */}
        <div className="flex items-center gap-2 rounded border border-zinc-300 bg-zinc-200/60 px-3 py-1.5">
          <span className="text-lg font-black text-zinc-600">T</span>
          <div className="text-left">
            <p className="text-[9px] font-bold uppercase text-zinc-500">Teen</p>
            <p className="text-[8px] text-zinc-400">Fantasy Violence, Language</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
