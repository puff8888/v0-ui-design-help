"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Coins, Sword, CreditCard, Crown, CheckCircle, XCircle } from "lucide-react"

// Mock products with their game metafields mapping
const MOCK_PRODUCTS_META = [
  {
    id: 1,
    title: "10,000 Zeny Pack",
    productType: "Currency",
    handle: "10000-zeny-pack",
    hasMetafields: true,
    metafields: {
      item_type: "zeny",
      amount: "10000",
    },
  },
  {
    id: 2,
    title: "100,000 Zeny Pack",
    productType: "Currency",
    handle: "100000-zeny-pack",
    hasMetafields: true,
    metafields: {
      item_type: "zeny",
      amount: "100000",
    },
  },
  {
    id: 3,
    title: "Baphomet Card",
    productType: "Card",
    handle: "baphomet-card",
    hasMetafields: true,
    metafields: {
      item_type: "card",
      item_id: "4147",
    },
  },
  {
    id: 4,
    title: "Valkyrie Helm [1]",
    productType: "Equipment",
    handle: "valkyrie-helm",
    hasMetafields: true,
    metafields: {
      item_type: "equipment",
      item_id: "5210",
    },
  },
  {
    id: 5,
    title: "VIP 30 Days",
    productType: "VIP",
    handle: "vip-30-days",
    hasMetafields: true,
    metafields: {
      item_type: "vip",
      vip_level: "1",
      duration_days: "30",
    },
  },
  {
    id: 6,
    title: "+7 Assassin Dagger [3]",
    productType: "Equipment",
    handle: "assassin-dagger-7",
    hasMetafields: true,
    metafields: {
      item_type: "equipment",
      item_id: "1254",
    },
  },
]

function getTypeIcon(productType: string) {
  switch (productType.toLowerCase()) {
    case "currency":
      return <Coins className="h-4 w-4" />
    case "card":
      return <CreditCard className="h-4 w-4" />
    case "equipment":
      return <Sword className="h-4 w-4" />
    case "vip":
      return <Crown className="h-4 w-4" />
    default:
      return <Sword className="h-4 w-4" />
  }
}

export default function ProductsPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Products</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View Shopify products and their game metafields mapping for delivery
        </p>
      </div>

      <Card className="border-border/50 bg-card">
        <CardHeader>
          <CardTitle className="text-base">
            Product Metafields Checker
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="text-xs text-muted-foreground">Product</TableHead>
                <TableHead className="text-xs text-muted-foreground">Type</TableHead>
                <TableHead className="text-xs text-muted-foreground">Game Mapping</TableHead>
                <TableHead className="text-xs text-muted-foreground">Metafields</TableHead>
                <TableHead className="text-xs text-muted-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_PRODUCTS_META.map((product) => (
                <TableRow key={product.id} className="border-border/50">
                  <TableCell className="font-medium text-foreground">
                    {product.title}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="gap-1">
                      {getTypeIcon(product.productType)}
                      {product.productType}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {product.metafields.item_type}
                    {product.metafields.item_id && ` #${product.metafields.item_id}`}
                    {product.metafields.amount && ` x${product.metafields.amount}`}
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate font-mono text-xs text-muted-foreground">
                    {JSON.stringify(product.metafields)}
                  </TableCell>
                  <TableCell>
                    {product.hasMetafields ? (
                      <div className="flex items-center gap-1.5 text-success">
                        <CheckCircle className="h-3.5 w-3.5" />
                        <span className="text-xs">Configured</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-destructive">
                        <XCircle className="h-3.5 w-3.5" />
                        <span className="text-xs">Missing</span>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <h3 className="font-semibold text-foreground">Shopify Metafields Setup</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {'Each Shopify product needs a "game" namespace with metafields to enable automatic delivery. Required fields depend on the item type:'}
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Coins className="h-3.5 w-3.5 text-primary" />
              <span>
                <strong className="text-foreground">Zeny:</strong> item_type, amount
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Sword className="h-3.5 w-3.5 text-primary" />
              <span>
                <strong className="text-foreground">Items/Cards/Equipment:</strong> item_type, item_id
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Crown className="h-3.5 w-3.5 text-primary" />
              <span>
                <strong className="text-foreground">VIP:</strong> item_type, vip_level, duration_days
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
