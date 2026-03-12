import type { ShopifyProduct } from "@/lib/shopify/types"

/**
 * Mock data for preview when Shopify is not connected.
 * These represent typical Ragnarok Online shop items.
 */
export const MOCK_PRODUCTS: ShopifyProduct[] = [
  {
    id: "gid://shopify/Product/1",
    title: "10,000 Zeny Pack",
    description: "Boost your Ragnarok Online wallet with 10,000 Zeny instantly delivered to your character's mailbox.",
    descriptionHtml: "<p>Boost your Ragnarok Online wallet with 10,000 Zeny instantly delivered to your character's mailbox.</p>",
    handle: "10000-zeny-pack",
    availableForSale: true,
    productType: "Currency",
    options: [],
    images: { edges: [] },
    priceRange: { minVariantPrice: { amount: "99.00", currencyCode: "THB" } },
    compareAtPriceRange: { minVariantPrice: null },
    variants: [
      {
        id: "gid://shopify/ProductVariant/1",
        title: "Default",
        availableForSale: true,
        selectedOptions: [],
        price: { amount: "99.00", currencyCode: "THB" },
      },
    ],
  },
  {
    id: "gid://shopify/Product/2",
    title: "100,000 Zeny Pack",
    description: "A hefty pile of Zeny for serious adventurers. 100,000 Zeny delivered via in-game mail.",
    descriptionHtml: "<p>A hefty pile of Zeny for serious adventurers. 100,000 Zeny delivered via in-game mail.</p>",
    handle: "100000-zeny-pack",
    availableForSale: true,
    productType: "Currency",
    options: [],
    images: { edges: [] },
    priceRange: { minVariantPrice: { amount: "799.00", currencyCode: "THB" } },
    compareAtPriceRange: { minVariantPrice: { amount: "999.00", currencyCode: "THB" } },
    variants: [
      {
        id: "gid://shopify/ProductVariant/2",
        title: "Default",
        availableForSale: true,
        selectedOptions: [],
        price: { amount: "799.00", currencyCode: "THB" },
      },
    ],
  },
  {
    id: "gid://shopify/Product/3",
    title: "Baphomet Card",
    description: "The legendary Baphomet Card. Adds splash damage to your attacks. Sent directly to your mailbox.",
    descriptionHtml: "<p>The legendary Baphomet Card. Adds splash damage to your attacks. Sent directly to your mailbox.</p>",
    handle: "baphomet-card",
    availableForSale: true,
    productType: "Card",
    options: [],
    images: { edges: [] },
    priceRange: { minVariantPrice: { amount: "2500.00", currencyCode: "THB" } },
    compareAtPriceRange: { minVariantPrice: null },
    variants: [
      {
        id: "gid://shopify/ProductVariant/3",
        title: "Default",
        availableForSale: true,
        selectedOptions: [],
        price: { amount: "2500.00", currencyCode: "THB" },
      },
    ],
  },
  {
    id: "gid://shopify/Product/4",
    title: "Valkyrie Helm [1]",
    description: "A magnificent helm blessed by the Valkyries. DEF +5, MDEF +5. One card slot.",
    descriptionHtml: "<p>A magnificent helm blessed by the Valkyries. DEF +5, MDEF +5. One card slot.</p>",
    handle: "valkyrie-helm",
    availableForSale: true,
    productType: "Equipment",
    options: [],
    images: { edges: [] },
    priceRange: { minVariantPrice: { amount: "3500.00", currencyCode: "THB" } },
    compareAtPriceRange: { minVariantPrice: null },
    variants: [
      {
        id: "gid://shopify/ProductVariant/4",
        title: "Default",
        availableForSale: true,
        selectedOptions: [],
        price: { amount: "3500.00", currencyCode: "THB" },
      },
    ],
  },
  {
    id: "gid://shopify/Product/5",
    title: "VIP 30 Days",
    description: "30 days of VIP status. Bonus EXP rates, access to exclusive maps, and premium support.",
    descriptionHtml: "<p>30 days of VIP status. Bonus EXP rates, access to exclusive maps, and premium support.</p>",
    handle: "vip-30-days",
    availableForSale: true,
    productType: "VIP",
    options: [],
    images: { edges: [] },
    priceRange: { minVariantPrice: { amount: "299.00", currencyCode: "THB" } },
    compareAtPriceRange: { minVariantPrice: null },
    variants: [
      {
        id: "gid://shopify/ProductVariant/5",
        title: "Default",
        availableForSale: true,
        selectedOptions: [],
        price: { amount: "299.00", currencyCode: "THB" },
      },
    ],
  },
  {
    id: "gid://shopify/Product/6",
    title: "+7 Assassin Dagger [3]",
    description: "A deadly dagger refined to +7, perfect for Assassin Cross builds. Three card slots.",
    descriptionHtml: "<p>A deadly dagger refined to +7, perfect for Assassin Cross builds. Three card slots.</p>",
    handle: "assassin-dagger-7",
    availableForSale: true,
    productType: "Equipment",
    options: [],
    images: { edges: [] },
    priceRange: { minVariantPrice: { amount: "1800.00", currencyCode: "THB" } },
    compareAtPriceRange: { minVariantPrice: { amount: "2200.00", currencyCode: "THB" } },
    variants: [
      {
        id: "gid://shopify/ProductVariant/6",
        title: "Default",
        availableForSale: true,
        selectedOptions: [],
        price: { amount: "1800.00", currencyCode: "THB" },
      },
    ],
  },
]

export function getMockProduct(handle: string): ShopifyProduct | null {
  return MOCK_PRODUCTS.find((p) => p.handle === handle) || null
}
