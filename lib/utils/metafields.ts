/**
 * Fetch product metafields from Shopify Admin GraphQL API.
 * Metafields in the "game" namespace define item delivery behavior:
 *   - item_type: "zeny" | "item" | "card" | "equipment" | "vip"
 *   - item_id: rAthena item DB ID (for items/cards/equipment)
 *   - amount: quantity of zeny or items
 *   - vip_level: group_id for VIP
 *   - duration_days: VIP duration in days
 */
export interface GameMetafields {
  item_type?: string
  item_id?: string
  amount?: string
  vip_level?: string
  duration_days?: string
  [key: string]: string | undefined
}

export async function fetchProductMetafields(
  productId: string | number
): Promise<GameMetafields> {
  const shopifyDomain = process.env.SHOPIFY_SHOP_DOMAIN
  const accessToken = process.env.SHOPIFY_ACCESS_TOKEN

  if (!shopifyDomain || !accessToken) {
    console.error("Missing SHOPIFY_SHOP_DOMAIN or SHOPIFY_ACCESS_TOKEN")
    return {}
  }

  // Shopify Admin GraphQL expects a GID format
  const gid =
    typeof productId === "string" && productId.startsWith("gid://")
      ? productId
      : `gid://shopify/Product/${productId}`

  const query = `
    query getProductMetafields($id: ID!) {
      product(id: $id) {
        metafields(first: 20, namespace: "game") {
          edges {
            node {
              key
              value
            }
          }
        }
      }
    }
  `

  try {
    const response = await fetch(
      `https://${shopifyDomain}/admin/api/2024-10/graphql.json`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": accessToken,
        },
        body: JSON.stringify({
          query,
          variables: { id: gid },
        }),
      }
    )

    if (!response.ok) {
      console.error(
        `Shopify Admin API error: ${response.status} ${response.statusText}`
      )
      return {}
    }

    const data = await response.json()
    const metafields: GameMetafields = {}

    data.data?.product?.metafields?.edges?.forEach(
      (edge: { node: { key: string; value: string } }) => {
        metafields[edge.node.key] = edge.node.value
      }
    )

    return metafields
  } catch (error) {
    console.error("Failed to fetch product metafields:", error)
    return {}
  }
}
