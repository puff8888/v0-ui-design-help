import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { LeftSidebar } from "@/components/layout/left-sidebar"
import { RightSidebar } from "@/components/layout/right-sidebar"
import { HeroSection } from "@/components/landing/hero-section"
import { NewsSection } from "@/components/landing/news-section"
import { CategoriesSection } from "@/components/landing/categories-section"
import { Download, UserPlus } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background image - warm beige sky like iRO */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/images/bg-banner.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-50/80" />
      </div>

      {/* LUNA character art - left side (adventurer) */}
      <div className="luna-float pointer-events-none fixed bottom-0 left-0 z-30 hidden 2xl:block">
        <Image
          src="/images/luna-left.png"
          alt="LUNA - Adventurer"
          width={280}
          height={400}
          className="h-auto w-52 object-contain opacity-95 drop-shadow-lg xl:w-64 2xl:w-72"
        />
      </div>

      {/* LUNA character art - right side (princess) */}
      <div className="luna-float pointer-events-none fixed bottom-0 right-0 z-30 hidden 2xl:block" style={{ animationDelay: "2s" }}>
        <Image
          src="/images/luna-right.png"
          alt="LUNA - Princess"
          width={280}
          height={400}
          className="h-auto w-52 object-contain opacity-95 drop-shadow-lg xl:w-64 2xl:w-72"
        />
      </div>

      {/* Logo area */}
      <div className="relative flex flex-col items-center pb-2 pt-4">
        <h1 className="font-serif text-3xl font-bold tracking-wider text-amber-900 drop-shadow-sm md:text-4xl lg:text-5xl">
          RAGNAROK
        </h1>
        <p className="font-serif text-xs font-semibold uppercase tracking-[0.3em] text-amber-800/70">
          Ragnarok Online
        </p>
      </div>

      <SiteHeader />

      {/* Action buttons row */}
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 px-4 py-3">
        <Link
          href="#"
          className="flex items-center gap-1.5 rounded bg-red-700 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-50 shadow transition-colors hover:bg-red-600"
        >
          <UserPlus className="h-3.5 w-3.5" />
          Register Free Now
        </Link>
        <Link
          href="#"
          className="flex items-center gap-1.5 rounded bg-amber-700 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-50 shadow transition-colors hover:bg-amber-600"
        >
          <Download className="h-3.5 w-3.5" />
          Client Download
        </Link>
      </div>

      {/* Main 3-column layout */}
      <div className="mx-auto flex max-w-5xl gap-3 px-4 pb-6">
        {/* Left sidebar - metallic tabs */}
        <div className="hidden lg:block">
          <LeftSidebar />
        </div>

        {/* Center content with ornate frame top */}
        <main className="content-frame min-w-0 flex-1">
          <div className="relative z-1">
            <HeroSection />
            <NewsSection />
            <CategoriesSection />
          </div>
        </main>

        {/* Right sidebar */}
        <RightSidebar />
      </div>

      {/* Ornate divider */}
      <div className="flex justify-center py-4">
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-700/40 to-transparent" />
      </div>

      <SiteFooter />
    </div>
  )
}
