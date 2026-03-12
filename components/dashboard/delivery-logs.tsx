"use client"

import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, Loader2, Mail, Coins, CreditCard, Crown, Sword } from "lucide-react"
import type { MockDeliveryLog } from "@/lib/mock-dashboard-data"

function getStatusIcon(status: string) {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-success" />
    case "failed":
      return <XCircle className="h-4 w-4 text-destructive" />
    case "processing":
      return <Loader2 className="h-4 w-4 animate-spin text-chart-4" />
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />
  }
}

function getDeliveryIcon(type: string) {
  switch (type) {
    case "zeny":
    case "currency":
      return <Coins className="h-4 w-4" />
    case "card":
      return <CreditCard className="h-4 w-4" />
    case "equipment":
      return <Sword className="h-4 w-4" />
    case "vip":
      return <Crown className="h-4 w-4" />
    default:
      return <Mail className="h-4 w-4" />
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("th-TH", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
}

export function DeliveryLogs({ logs }: { logs: MockDeliveryLog[] }) {
  if (logs.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No delivery attempts yet.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => {
        const itemData = log.item_data as Record<string, unknown>
        return (
          <div
            key={log.id}
            className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 p-4"
          >
            {/* Timeline dot */}
            <div className="mt-0.5">{getStatusIcon(log.status)}</div>

            {/* Content */}
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  {getDeliveryIcon(log.delivery_type)}
                  <span className="capitalize">{log.delivery_type}</span>
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs capitalize ${
                    log.status === "completed"
                      ? "border-success/20 bg-success/10 text-success"
                      : log.status === "failed"
                        ? "border-destructive/20 bg-destructive/10 text-destructive"
                        : "border-chart-4/20 bg-chart-4/10 text-chart-4"
                  }`}
                >
                  {log.status}
                </Badge>
              </div>

              {itemData?.title && (
                <p className="text-sm text-muted-foreground">
                  {String(itemData.title)}
                  {itemData.quantity && ` x${String(itemData.quantity)}`}
                </p>
              )}

              {log.player_character && (
                <p className="text-xs text-muted-foreground">
                  Delivered to: <span className="text-primary">{log.player_character}</span>
                </p>
              )}

              {log.error_message && (
                <p className="text-xs text-destructive">{log.error_message}</p>
              )}

              <p className="text-xs text-muted-foreground/60">
                {formatDate(log.created_at)}
                {log.delivered_at &&
                  ` - Completed ${formatDate(log.delivered_at)}`}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
