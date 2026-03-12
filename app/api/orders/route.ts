import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db/postgres"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get("status")
    const search = searchParams.get("search")
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")
    const offset = (page - 1) * limit

    let whereClause = "WHERE 1=1"
    const params: unknown[] = []
    let paramIndex = 0

    if (status && status !== "all") {
      params.push(status)
      whereClause += ` AND o.status = $${++paramIndex}`
    }

    if (search) {
      params.push(`%${search}%`)
      const searchIdx = ++paramIndex
      whereClause += ` AND (o.character_name ILIKE $${searchIdx} OR o.shopify_order_number ILIKE $${searchIdx} OR o.customer_email ILIKE $${searchIdx})`
    }

    // Count total
    const countParams = [...params]
    const countResult = await query<{ count: string }>(
      `SELECT COUNT(*) as count FROM game_orders o ${whereClause}`,
      countParams
    )
    const total = parseInt(countResult[0]?.count || "0")

    // Fetch orders
    params.push(limit, offset)
    const orders = await query(
      `SELECT o.*, 
        (SELECT COUNT(*) FROM delivery_logs dl WHERE dl.order_id = o.id) as delivery_count,
        (SELECT COUNT(*) FROM delivery_logs dl WHERE dl.order_id = o.id AND dl.status = 'completed') as delivered_count
       FROM game_orders o
       ${whereClause}
       ORDER BY o.created_at DESC
       LIMIT $${++paramIndex} OFFSET $${++paramIndex}`,
      params
    )

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error: unknown) {
    console.error("Orders API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    )
  }
}
