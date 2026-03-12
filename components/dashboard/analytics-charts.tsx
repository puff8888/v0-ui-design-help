"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts"

interface AnalyticsChartsProps {
  revenueData: Array<{ date: string; revenue: number }>
  deliveryTypeData: Array<{ name: string; value: number }>
  orderStats: {
    completedOrders: number
    failedOrders: number
    pendingOrders: number
  }
}

const PIE_COLORS = [
  "oklch(0.78 0.16 70)",   // primary/gold
  "oklch(0.65 0.15 160)",  // chart-2/teal
  "oklch(0.60 0.20 30)",   // chart-3/red
  "oklch(0.70 0.12 200)",  // chart-4/blue
]

export function AnalyticsCharts({
  revenueData,
  deliveryTypeData,
  orderStats,
}: AnalyticsChartsProps) {
  const barData = [
    { name: "Completed", count: orderStats.completedOrders },
    { name: "Failed", count: orderStats.failedOrders },
    { name: "Pending", count: orderStats.pendingOrders },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Revenue Chart */}
      <Card className="border-border/50 bg-card lg:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground">
            Revenue (7 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.78 0.16 70)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="oklch(0.78 0.16 70)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.01 250)" />
                <XAxis dataKey="date" tick={{ fill: "oklch(0.60 0.02 80)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "oklch(0.60 0.02 80)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.01 250)",
                    border: "1px solid oklch(0.25 0.01 250)",
                    borderRadius: "8px",
                    color: "oklch(0.93 0.01 80)",
                  }}
                  formatter={(value: number) => [`${value.toLocaleString()} THB`, "Revenue"]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="oklch(0.78 0.16 70)"
                  strokeWidth={2}
                  fill="url(#revenueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Types */}
      <Card className="border-border/50 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground">
            Delivery Types
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deliveryTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {deliveryTypeData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.01 250)",
                    border: "1px solid oklch(0.25 0.01 250)",
                    borderRadius: "8px",
                    color: "oklch(0.93 0.01 80)",
                  }}
                  formatter={(value: number) => [`${value}%`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {deliveryTypeData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                />
                {entry.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Order Status */}
      <Card className="border-border/50 bg-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground">
            Order Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.01 250)" />
                <XAxis dataKey="name" tick={{ fill: "oklch(0.60 0.02 80)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "oklch(0.60 0.02 80)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.17 0.01 250)",
                    border: "1px solid oklch(0.25 0.01 250)",
                    borderRadius: "8px",
                    color: "oklch(0.93 0.01 80)",
                  }}
                />
                <Bar dataKey="count" fill="oklch(0.78 0.16 70)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
