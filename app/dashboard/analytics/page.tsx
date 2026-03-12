"use client"

import { AnalyticsCharts } from "@/components/dashboard/analytics-charts"
import { MOCK_REVENUE_DATA, MOCK_DELIVERY_TYPE_DATA, MOCK_STATS } from "@/lib/mock-dashboard-data"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Revenue trends, delivery metrics, and order statistics
        </p>
      </div>

      <AnalyticsCharts
        revenueData={MOCK_REVENUE_DATA}
        deliveryTypeData={MOCK_DELIVERY_TYPE_DATA}
        orderStats={{
          completedOrders: MOCK_STATS.completedOrders,
          failedOrders: MOCK_STATS.failedOrders,
          pendingOrders: MOCK_STATS.pendingOrders,
        }}
      />
    </div>
  )
}
