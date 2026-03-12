"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { DeliveryLogs } from "@/components/dashboard/delivery-logs"
import { MOCK_ORDERS, MOCK_DELIVERY_LOGS } from "@/lib/mock-dashboard-data"
import { ArrowLeft, RefreshCw, User, Mail, Sword, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function formatCurrency(amount: string, currency: string) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
  }).format(parseFloat(amount))
}

function getStatusColor(status: string) {
  switch (status) {
    case "completed":
      return "bg-success/10 text-success border-success/20"
    case "processing":
      return "bg-chart-4/10 text-chart-4 border-chart-4/20"
    case "pending":
      return "bg-primary/10 text-primary border-primary/20"
    case "failed":
      return "bg-destructive/10 text-destructive border-destructive/20"
    default:
      return ""
  }
}

export default function OrderDetailPage() {
  const params = useParams()
  const orderId = parseInt(params.id as string)
  const order = MOCK_ORDERS.find((o) => o.id === orderId) || MOCK_ORDERS[0]
  const logs = MOCK_DELIVERY_LOGS.filter((l) => l.order_id === orderId)

  return (
    <div className="space-y-6 p-6">
      {/* Back + Title */}
      <div>
        <Link
          href="/dashboard/orders"
          className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Orders
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-foreground">
              Order {order.shopify_order_number}
            </h1>
            <Badge
              variant="outline"
              className={`capitalize ${getStatusColor(order.status)}`}
            >
              {order.status}
            </Badge>
          </div>
          {(order.status === "failed" || order.status === "partial") && (
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Retry Delivery
            </Button>
          )}
        </div>
      </div>

      {/* Order Info Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50 bg-card">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Sword className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Character</p>
              <p className="text-sm font-semibold text-primary">
                {order.character_name || "Not provided"}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium text-foreground">
                {order.customer_email}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <DollarSign className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-sm font-semibold text-foreground">
                {formatCurrency(order.total_price, order.currency)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-card">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date</p>
              <p className="text-sm font-medium text-foreground">
                {formatDate(order.created_at)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Error Message */}
      {order.error_message && (
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="p-4">
            <p className="text-sm font-medium text-destructive">
              Error: {order.error_message}
            </p>
          </CardContent>
        </Card>
      )}

      <Separator />

      {/* Delivery Timeline */}
      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Mail className="h-4 w-4 text-primary" />
            Delivery Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DeliveryLogs logs={logs.length > 0 ? logs : MOCK_DELIVERY_LOGS.slice(0, 2)} />
        </CardContent>
      </Card>
    </div>
  )
}
