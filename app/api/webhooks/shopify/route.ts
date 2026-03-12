import { NextRequest, NextResponse } from "next/server"
import { verifyShopifyHMAC } from "@/lib/utils/hmac"
import { processOrder } from "@/lib/services/order-processor"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  try {
    // 1. Read raw body
    const rawBody = await req.text()

    // 2. Verify HMAC signature
    const hmacHeader = req.headers.get("x-shopify-hmac-sha256")
    if (!hmacHeader) {
      return NextResponse.json(
        { error: "Missing HMAC header" },
        { status: 401 }
      )
    }

    const secret = process.env.SHOPIFY_WEBHOOK_SECRET
    if (!secret) {
      console.error("SHOPIFY_WEBHOOK_SECRET not configured")
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      )
    }

    if (!verifyShopifyHMAC(rawBody, hmacHeader, secret)) {
      console.error("Invalid HMAC signature")
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      )
    }

    // 3. Parse order data
    const orderData = JSON.parse(rawBody)
    console.log(
      `Webhook received: Order ${orderData.order_number || orderData.name || orderData.id}`
    )

    // 4. Process order asynchronously (fire-and-forget)
    // Return 200 immediately so Shopify doesn't retry
    processOrder(orderData).catch((err) => {
      console.error("Order processing error:", err)
    })

    // 5. Respond immediately
    return NextResponse.json(
      { received: true, order: orderData.order_number || orderData.id },
      { status: 200 }
    )
  } catch (error: unknown) {
    console.error("Webhook handler error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
