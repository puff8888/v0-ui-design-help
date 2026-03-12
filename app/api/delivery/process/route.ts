import { NextRequest, NextResponse } from "next/server"
import { processOrder } from "@/lib/services/order-processor"
import { queryOne } from "@/lib/db/postgres"

export const dynamic = "force-dynamic"

/**
 * Manual delivery trigger - re-process a failed order.
 * POST /api/delivery/process { orderId: number }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { orderId } = body

    if (!orderId) {
      return NextResponse.json(
        { error: "orderId is required" },
        { status: 400 }
      )
    }

    // Fetch the order's raw data
    const order = await queryOne<{ raw_data: Record<string, unknown>; status: string }>(
      "SELECT raw_data, status FROM game_orders WHERE id = $1",
      [orderId]
    )

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      )
    }

    if (!order.raw_data) {
      return NextResponse.json(
        { error: "No raw order data available for reprocessing" },
        { status: 400 }
      )
    }

    // Re-process the order
    const result = await processOrder(
      order.raw_data as Parameters<typeof processOrder>[0]
    )

    return NextResponse.json(result)
  } catch (error: unknown) {
    console.error("Manual delivery error:", error)
    return NextResponse.json(
      { error: "Failed to process delivery" },
      { status: 500 }
    )
  }
}
