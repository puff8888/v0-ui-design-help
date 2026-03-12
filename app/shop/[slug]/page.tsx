import Image from "next/image"
import { getProduct } from "@/lib/shopify"
import { getMockProduct, MOCK_PRODUCTS } from "@/lib/mock-data"
import { ShopifyProduct } from "@/lib/shopify/types"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Sword, ArrowLeft, Coins, CreditCard, Crown, Mail, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { LeftSidebar } from "@/components/layout/left-sidebar"

export const dynamic = "force-dynamic"

function getItemIcon(productType: string | null) {
  switch (productType?.toLowerCase()) {
    case "currency": return <Coins className="h-5 w-5" />
    case "card": return <CreditCard className="h-5 w-5" />
    case "equipment": return <Sword className="h-5 w-5" />
    case "vip": return <Crown className="h-5 w-5" />
    default: return <Sword className="h-5 w-5" />
  }
}

function formatPrice(amount: string, currencyCode: string) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 0,
  }).format(parseFloat(amount))
}

async function getShopProduct(slug: string): Promise<ShopifyProduct | null> {
  try {
    const product = await getProduct(slug)
    if (product) return product
    return getMockProduct(slug)
  } catch {
    return getMockProduct(slug)
  }
}

export async function generateStaticParams() {
  return MOCK_PRODUCTS.map((p) => ({ slug: p.handle }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getShopProduct(slug)

  if (!product) {
    notFound()
  }

  const price = product.priceRange.minVariantPrice
  const comparePrice = product.compareAtPriceRange?.minVariantPrice
  const hasDiscount = comparePrice && parseFloat(comparePrice.amount) > parseFloat(price.amount)
  const imageUrl = product.images?.edges?.[0]?.node?.url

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
          {/* Breadcrumb */}
          <div className="dark-panel mb-3 overflow-hidden px-4 py-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3 w-3" />
              Back to Kafra Shop
            </Link>
          </div>

          {/* Product detail panel */}
          <div className="dark-panel overflow-hidden">
            <div className="section-header-bar px-4 py-2">
              <span className="font-serif text-sm font-bold uppercase tracking-wider text-zinc-100">
                Item Details
              </span>
            </div>

            <div className="grid gap-6 p-5 md:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-square overflow-hidden rounded-sm border border-zinc-600/50 bg-zinc-800/60">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={product.images.edges[0]?.node?.altText || product.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded border border-zinc-600 bg-zinc-700/60 text-primary">
                      {getItemIcon(product.productType)}
                    </div>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col">
                {product.productType && (
                  <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded bg-zinc-700/60 px-2.5 py-1 text-primary">
                    {getItemIcon(product.productType)}
                    <span className="text-[10px] font-semibold uppercase tracking-wider">
                      {product.productType}
                    </span>
                  </div>
                )}

                <h1 className="font-serif text-xl font-bold tracking-wide text-zinc-100 lg:text-2xl">
                  {product.title}
                </h1>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-serif text-2xl font-bold text-primary">
                    {formatPrice(price.amount, price.currencyCode)}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-zinc-500 line-through">
                      {formatPrice(comparePrice.amount, comparePrice.currencyCode)}
                    </span>
                  )}
                </div>

                <div className="my-4 h-px bg-zinc-700/50" />

                <div
                  className="prose prose-sm prose-invert leading-relaxed text-zinc-400"
                  dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                />

                <div className="my-4 h-px bg-zinc-700/50" />

                {/* Character name input */}
                <div className="rounded border border-primary/20 bg-primary/5 p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                    <Shield className="h-4 w-4 text-primary" />
                    Delivery Information
                  </h3>
                  <div className="mt-3">
                    <Label
                      htmlFor="character-name"
                      className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500"
                    >
                      Character Name (IGN)
                    </Label>
                    <Input
                      id="character-name"
                      placeholder="Enter your in-game character name"
                      className="mt-1.5 border-zinc-600 bg-zinc-800 text-zinc-200 placeholder:text-zinc-600"
                    />
                    <p className="mt-1 text-[10px] text-zinc-600">
                      Items will be delivered to this character via in-game mail.
                    </p>
                  </div>
                </div>

                {/* Buy button */}
                <Button
                  size="lg"
                  className="mt-4 w-full gap-2 bg-primary font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
                >
                  <Mail className="h-4 w-4" />
                  Buy Now - {formatPrice(price.amount, price.currencyCode)}
                </Button>

                {/* Info */}
                <div className="mt-3 space-y-1.5 text-[11px] text-zinc-500">
                  <p className="flex items-center gap-2">
                    <Mail className="h-3 w-3 text-primary/60" />
                    Delivered via in-game mailbox within minutes
                  </p>
                  <p className="flex items-center gap-2">
                    <Shield className="h-3 w-3 text-primary/60" />
                    Secure payment through Shopify
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}
