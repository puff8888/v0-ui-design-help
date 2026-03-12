"use client"

import { OrdersList } from "@/components/dashboard/orders-list"
import { MOCK_ORDERS } from "@/lib/mock-dashboard-data"

export default function OrdersPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage all Shopify orders and their delivery status
        </p>
      </div>

      <OrdersList
        orders={MOCK_ORDERS}
        pagination={{ page: 1, totalPages: 1, total: MOCK_ORDERS.length }}
      />
    </div>
  )
}
