import { query, queryOne } from "@/lib/db/postgres"
import { fetchAndDeliverItem } from "./item-delivery"

interface ShopifyOrder {
  id: number | string
  order_number?: number | string
  name?: string
  email?: string
  customer_email?: string
  total_price?: string
  currency?: string
  note?: string
  note_attributes?: Array<{ name: string; value: string }>
  line_items?: Array<Record<string, unknown>>
  [key: string]: unknown
}

/**
 * Extract the in-game character name from Shopify order data.
 * Checks note_attributes first (key: "character_name" or "Character Name"),
 * then falls back to the plain order note.
 */
function extractCharacterName(orderData: ShopifyOrder): string | null {
  // Check note_attributes (custom fields from Shopify checkout)
  if (orderData.note_attributes && Array.isArray(orderData.note_attributes)) {
    const charAttr = orderData.note_attributes.find(
      (attr) =>
        attr.name.toLowerCase() === "character_name" ||
        attr.name.toLowerCase() === "character name" ||
        attr.name.toLowerCase() === "char_name" ||
        attr.name.toLowerCase() === "ign"
    )
    if (charAttr?.value) return charAttr.value.trim()
  }

  // Fallback: plain order note
  if (orderData.note) {
    return orderData.note.trim()
  }

  return null
}

/**
 * Process a Shopify order: save to DB, resolve player, deliver items.
 */
export async function processOrder(
  orderData: ShopifyOrder
): Promise<{ success: boolean; message: string }> {
  const shopifyOrderId = String(orderData.id)
  const orderNumber =
    String(orderData.order_number || orderData.name || shopifyOrderId)
  const email = orderData.customer_email || orderData.email || ""
  const totalPrice = parseFloat(orderData.total_price || "0")
  const currency = orderData.currency || "THB"
  const characterName = extractCharacterName(orderData)

  try {
    // 1. Upsert order
    const orderRow = await queryOne<{ id: number }>(
      `INSERT INTO game_orders (shopify_order_id, shopify_order_number, customer_email, character_name, total_price, currency, status, raw_data, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, 'processing', $7, NOW(), NOW())
       ON CONFLICT (shopify_order_id) DO UPDATE SET status = 'processing', updated_at = NOW()
       RETURNING id`,
      [
        shopifyOrderId,
        orderNumber,
        email,
        characterName,
        totalPrice,
        currency,
        JSON.stringify(orderData),
      ]
    )

    if (!orderRow) {
      throw new Error("Failed to upsert order")
    }

    const orderId = orderRow.id

    // 2. Upsert player
    let playerId: number | null = null
    if (email) {
      const playerRow = await queryOne<{ id: number }>(
        `INSERT INTO players (email, character_name, total_spent, order_count, created_at)
         VALUES ($1, $2, $3, 1, NOW())
         ON CONFLICT (email) DO UPDATE SET
           character_name = COALESCE($2, players.character_name),
           total_spent = players.total_spent + $3,
           order_count = players.order_count + 1
         RETURNING id`,
        [email, characterName, totalPrice]
      )
      playerId = playerRow?.id ?? null
    }

    // 3. Process line items
    const lineItems = orderData.line_items || []
    let allSuccess = true
    const errors: string[] = []

    if (!characterName) {
      // No character name - mark as failed
      await query(
        "UPDATE game_orders SET status = 'failed', error_message = 'No character name provided' WHERE id = $1",
        [orderId]
      )
      return {
        success: false,
        message: `Order ${orderNumber}: No character name provided in order notes`,
      }
    }

    for (const item of lineItems) {
      const result = await fetchAndDeliverItem(
        orderId,
        playerId,
        characterName,
        item
      )
      if (!result.success) {
        allSuccess = false
        errors.push(result.message)
      }
    }

    // 4. Update order status
    if (allSuccess) {
      await query(
        "UPDATE game_orders SET status = 'completed', delivered_at = NOW(), updated_at = NOW() WHERE id = $1",
        [orderId]
      )
    } else {
      await query(
        "UPDATE game_orders SET status = 'partial', error_message = $1, updated_at = NOW() WHERE id = $2",
        [errors.join("; "), orderId]
      )
    }

    return {
      success: allSuccess,
      message: allSuccess
        ? `Order ${orderNumber} fully delivered to ${characterName}`
        : `Order ${orderNumber} partially delivered. Errors: ${errors.join("; ")}`,
    }
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error"

    // Try to mark order as failed
    try {
      await query(
        "UPDATE game_orders SET status = 'failed', error_message = $1, updated_at = NOW() WHERE shopify_order_id = $2",
        [errorMessage, shopifyOrderId]
      )
    } catch {
      // Ignore secondary error
    }

    return { success: false, message: errorMessage }
  }
}
