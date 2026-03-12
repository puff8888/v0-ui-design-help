"use client"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Eye, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import type { MockOrder } from "@/lib/mock-dashboard-data"

function getStatusVariant(status: string) {
  switch (status) {
    case "completed":
      return "default" as const
    case "processing":
      return "secondary" as const
    case "pending":
      return "outline" as const
    case "failed":
      return "destructive" as const
    case "partial":
      return "secondary" as const
    default:
      return "outline" as const
  }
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

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("th-TH", {
    month: "short",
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

interface OrdersListProps {
  orders: MockOrder[]
  pagination?: {
    page: number
    totalPages: number
    total: number
  }
}

export function OrdersList({ orders, pagination }: OrdersListProps) {
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filtered = orders.filter((order) => {
    const matchesSearch =
      !search ||
      order.character_name?.toLowerCase().includes(search.toLowerCase()) ||
      order.shopify_order_number?.toLowerCase().includes(search.toLowerCase()) ||
      order.customer_email?.toLowerCase().includes(search.toLowerCase())
    const matchesStatus =
      filterStatus === "all" || order.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const statuses = ["all", "completed", "processing", "pending", "failed"]

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by character, order #, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border-border bg-secondary pl-9 sm:w-80"
          />
        </div>
        <div className="flex gap-1.5">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                filterStatus === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border/50 bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-xs text-muted-foreground">Order</TableHead>
              <TableHead className="text-xs text-muted-foreground">Character</TableHead>
              <TableHead className="text-xs text-muted-foreground">Email</TableHead>
              <TableHead className="text-xs text-muted-foreground">Amount</TableHead>
              <TableHead className="text-xs text-muted-foreground">Status</TableHead>
              <TableHead className="text-xs text-muted-foreground">Delivery</TableHead>
              <TableHead className="text-xs text-muted-foreground">Date</TableHead>
              <TableHead className="text-xs text-muted-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((order) => (
              <TableRow key={order.id} className="border-border/50">
                <TableCell className="font-mono text-sm font-medium text-foreground">
                  {order.shopify_order_number}
                </TableCell>
                <TableCell className="text-sm text-primary font-medium">
                  {order.character_name || "-"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {order.customer_email}
                </TableCell>
                <TableCell className="text-sm font-medium text-foreground">
                  {formatCurrency(order.total_price, order.currency)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusVariant(order.status)}
                    className={`text-xs capitalize ${getStatusColor(order.status)}`}
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {order.delivered_count}/{order.delivery_count}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {formatDate(order.created_at)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Link href={`/dashboard/orders/${order.id}`}>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Eye className="h-3.5 w-3.5" />
                        <span className="sr-only">View order</span>
                      </Button>
                    </Link>
                    {order.status === "failed" && (
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-primary">
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span className="sr-only">Retry delivery</span>
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">
                  No orders found matching your criteria.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" className="h-8 w-8" disabled={pagination.page <= 1}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" disabled={pagination.page >= pagination.totalPages}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
