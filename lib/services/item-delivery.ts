import { query, queryOne } from "@/lib/db/postgres"
import {
  addZeny,
  sendToMailbox,
  activateVIP,
  findCharacter,
} from "@/lib/db/rathena"
import { fetchProductMetafields, GameMetafields } from "@/lib/utils/metafields"

interface DeliveryResult {
  success: boolean
  deliveryType: string
  message: string
}

/**
 * Deliver an item to a game character based on Shopify product metafields.
 * Logs the delivery attempt in delivery_logs.
 */
export async function deliverItem(
  orderId: number,
  playerId: number | null,
  characterName: string,
  lineItem: Record<string, unknown>,
  metafields: GameMetafields
): Promise<DeliveryResult> {
  const deliveryType = metafields.item_type || "unknown"

  // Create delivery log entry
  const logRow = await queryOne<{ id: number }>(
    `INSERT INTO delivery_logs (order_id, player_id, item_data, metafields, delivery_type, status, created_at)
     VALUES ($1, $2, $3, $4, $5, 'processing', NOW())
     RETURNING id`,
    [
      orderId,
      playerId,
      JSON.stringify(lineItem),
      JSON.stringify(metafields),
      deliveryType,
    ]
  )

  const logId = logRow?.id

  try {
    let result: { success: boolean; message: string }

    switch (deliveryType) {
      case "zeny":
      case "currency": {
        const amount = parseInt(metafields.amount || "0")
        if (amount <= 0) throw new Error("Invalid zeny amount")
        result = await addZeny(characterName, amount * (lineItem.quantity as number || 1))
        break
      }

      case "item":
      case "card":
      case "equipment": {
        const itemId = parseInt(metafields.item_id || "0")
        if (itemId <= 0) throw new Error("Invalid item_id in metafields")
        const character = await findCharacter(characterName)
        if (!character) throw new Error(`Character "${characterName}" not found`)
        result = await sendToMailbox(
          characterName,
          character.char_id,
          itemId,
          (lineItem.quantity as number) || 1
        )
        break
      }

      case "vip": {
        const vipLevel = parseInt(metafields.vip_level || "1")
        const durationDays = parseInt(metafields.duration_days || "30")
        result = await activateVIP(characterName, vipLevel, durationDays)
        break
      }

      default:
        throw new Error(`Unknown item_type: ${deliveryType}`)
    }

    if (!result.success) {
      throw new Error(result.message)
    }

    // Update delivery log to completed
    if (logId) {
      await query(
        "UPDATE delivery_logs SET status = 'completed', delivered_at = NOW() WHERE id = $1",
        [logId]
      )
    }

    return { success: true, deliveryType, message: result.message }
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown delivery error"

    // Update delivery log to failed
    if (logId) {
      await query(
        "UPDATE delivery_logs SET status = 'failed', error_message = $1 WHERE id = $2",
        [errorMessage, logId]
      )
    }

    return { success: false, deliveryType, message: errorMessage }
  }
}

/**
 * Fetch metafields for a product and deliver.
 * This is the main entry point called from order-processor for each line item.
 */
export async function fetchAndDeliverItem(
  orderId: number,
  playerId: number | null,
  characterName: string,
  lineItem: Record<string, unknown>
): Promise<DeliveryResult> {
  const productId = lineItem.product_id as string | number
  if (!productId) {
    return {
      success: false,
      deliveryType: "unknown",
      message: "No product_id on line item",
    }
  }

  const metafields = await fetchProductMetafields(productId)

  if (!metafields.item_type) {
    // Log a failed delivery for items without game metafields
    await query(
      `INSERT INTO delivery_logs (order_id, player_id, item_data, delivery_type, status, error_message, created_at)
       VALUES ($1, $2, $3, 'unknown', 'failed', 'No game metafields found for this product', NOW())`,
      [orderId, playerId, JSON.stringify(lineItem)]
    )
    return {
      success: false,
      deliveryType: "unknown",
      message: `No game metafields found for product ${productId}`,
    }
  }

  return deliverItem(orderId, playerId, characterName, lineItem, metafields)
}
