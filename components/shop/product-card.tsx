"use client"

import Image from "next/image"
import Link from "next/link"
import type { ShopifyProduct } from "@/lib/shopify/types"
import { Coins, Sword, CreditCard, Crown } from "lucide-react"

function getItemIcon(productType: string | null) {
  switch (productType?.toLowerCase()) {
    case "currency":
      return <Coins className="h-5 w-5" />
    case "card":
      return <CreditCard className="h-5 w-5" />
    case "equipment":
      return <Sword className="h-5 w-5" />
    case "vip":
      return <Crown className="h-5 w-5" />
    default:
      return <Sword className="h-5 w-5" />
  }
}

function formatPrice(amount: string, currencyCode: string) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 0,
  }).format(parseFloat(amount))
}

export function ProductCard({ product, priority = false }: { product: ShopifyProduct; priority?: boolean }) {
  const price = product.priceRange.minVariantPrice
  const comparePrice = product.compareAtPriceRange?.minVariantPrice
  const hasDiscount =
    comparePrice &&
    parseFloat(comparePrice.amount) > parseFloat(price.amount)
  const imageUrl = product.images?.edges?.[0]?.node?.url

  return (
    <Link href={`/shop/${product.handle}`}>
      <div className="dark-panel group overflow-hidden transition-all hover:border-primary/50">
        {/* Image area */}
        <div className="relative aspect-square overflow-hidden bg-zinc-800/60">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.images.edges[0]?.node?.altText || product.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority={priority}
              loading={priority ? "eager" : "lazy"}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded border border-zinc-600 bg-zinc-700/60 text-primary">
                {getItemIcon(product.productType)}
              </div>
            </div>
          )}
          {hasDiscount && (
            <span className="absolute right-2 top-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-red-50">
              Sale
            </span>
          )}
          {product.productType && (
            <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-zinc-900/70 px-2 py-0.5 backdrop-blur-sm">
              <span className="text-primary">{getItemIcon(product.productType)}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-200">
                {product.productType}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="text-sm font-semibold text-zinc-200 transition-colors group-hover:text-primary">
            {product.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-500">
            {product.description}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-serif text-base font-bold text-primary">
              {formatPrice(price.amount, price.currencyCode)}
            </span>
            {hasDiscount && (
              <span className="text-[11px] text-zinc-500 line-through">
                {formatPrice(comparePrice.amount, comparePrice.currencyCode)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
