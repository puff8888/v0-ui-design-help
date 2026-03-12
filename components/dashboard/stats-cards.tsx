"use client"

import { Card, CardContent } from "@/components/ui/card"
import { DollarSign, ShoppingCart, CheckCircle, Users } from "lucide-react"

interface StatsCardsProps {
  stats: {
    totalRevenue: number
    ordersToday: number
    deliverySuccessRate: number
    activePlayers: number
  }
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    minimumFractionDigits: 0,
  }).format(amount)
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      icon: DollarSign,
      change: "+12.5%",
    },
    {
      title: "Orders Today",
      value: String(stats.ordersToday),
      icon: ShoppingCart,
      change: "+3",
    },
    {
      title: "Delivery Rate",
      value: `${stats.deliverySuccessRate}%`,
      icon: CheckCircle,
      change: "Success",
    },
    {
      title: "Active Players",
      value: String(stats.activePlayers),
      icon: Users,
      change: "This week",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-border/50 bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  {card.title}
                </p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {card.change}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <card.icon className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
