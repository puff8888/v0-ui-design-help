import { NextRequest, NextResponse } from "next/server"
import { query, queryOne } from "@/lib/db/postgres"

export const dynamic = "force-dynamic"

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const order = await queryOne(
      `SELECT * FROM game_orders WHERE id = $1`,
      [parseInt(id)]
    )

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      )
    }

    const deliveryLogs = await query(
      `SELECT dl.*, p.email as player_email, p.character_name as player_character
       FROM delivery_logs dl
       LEFT JOIN players p ON dl.player_id = p.id
       WHERE dl.order_id = $1
       ORDER BY dl.created_at ASC`,
      [parseInt(id)]
    )

    return NextResponse.json({ order, deliveryLogs })
  } catch (error: unknown) {
    console.error("Order detail API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch order" },
      { status: 500 }
    )
  }
}
