import Image from "next/image"
import { getProducts } from "@/lib/shopify"
import { MOCK_PRODUCTS } from "@/lib/mock-data"
import { ProductCard } from "@/components/shop/product-card"
import { ShopifyProduct } from "@/lib/shopify/types"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { LeftSidebar } from "@/components/layout/left-sidebar"
import { Search } from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

async function getShopProducts(): Promise<ShopifyProduct[]> {
  try {
    const products = await getProducts({ first: 20 })
    if (products && products.length > 0) return products
    return MOCK_PRODUCTS
  } catch {
    return MOCK_PRODUCTS
  }
}

export default async function ShopPage() {
  const products = await getShopProducts()

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/images/bg-banner.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-50/80" />
      </div>

      {/* Logo */}
      <div className="relative flex flex-col items-center pb-2 pt-4">
        <Link href="/" className="font-serif text-3xl font-bold tracking-wider text-amber-900 drop-shadow-sm md:text-4xl">
          RAGNAROK
        </Link>
        <p className="font-serif text-xs font-semibold uppercase tracking-[0.3em] text-amber-800/70">
          Item Shop
        </p>
      </div>

      <SiteHeader />

      {/* 2-column layout */}
      <div className="mx-auto flex max-w-5xl gap-3 px-4 pb-6 pt-3">
        {/* Left sidebar */}
        <div className="hidden lg:block">
          <LeftSidebar />
        </div>

        {/* Main content with ornate frame */}
        <main className="content-frame min-w-0 flex-1">
          {/* Page header */}
          <div className="dark-panel mb-3 overflow-hidden">
            <div className="section-header-bar px-4 py-2">
              <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
                Kafra Shop - Item List
              </span>
            </div>
            <div className="p-4">
              <p className="text-xs leading-relaxed text-zinc-400">
                Browse in-game items, zeny packs, cards, equipment, and VIP packages. 
                All items are delivered directly to your character via in-game mail.
              </p>

              {/* Filter chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {["All", "Currency", "Card", "Equipment", "VIP"].map((type) => (
                  <button
                    key={type}
                    className="rounded border border-zinc-600 bg-zinc-700/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-300 transition-all hover:border-primary/50 hover:text-primary"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 3} />
              ))}
            </div>
          ) : (
            <div className="dark-panel flex flex-col items-center justify-center py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded border border-zinc-600 bg-zinc-700/60">
                <Search className="h-5 w-5 text-zinc-500" />
              </div>
              <h2 className="mt-3 font-serif text-base font-semibold text-zinc-200">
                No products found
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Connect your Shopify store to display products.
              </p>
            </div>
          )}
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}
