"use client"

import { StatsCards } from "@/components/dashboard/stats-cards"
import { OrdersList } from "@/components/dashboard/orders-list"
import { MOCK_STATS, MOCK_ORDERS } from "@/lib/mock-dashboard-data"
import { Sword } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Mobile header */}
      <div className="flex items-center justify-between lg:hidden">
        <div className="flex items-center gap-2">
          <Sword className="h-5 w-5 text-primary" />
          <span className="text-lg font-bold text-foreground">RO Admin</span>
        </div>
        <Link
          href="/shop"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          View Shop
        </Link>
      </div>

      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Overview of your Ragnarok Online shop
        </p>
      </div>

      {/* Stats */}
      <StatsCards stats={MOCK_STATS} />

      {/* Recent Orders */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Recent Orders
          </h2>
          <Link
            href="/dashboard/orders"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        <OrdersList orders={MOCK_ORDERS.slice(0, 5)} />
      </div>
    </div>
  )
}
