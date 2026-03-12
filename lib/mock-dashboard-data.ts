/**
 * Mock data for the admin dashboard preview.
 * Used when DATABASE_URL is not configured.
 */

export interface MockOrder {
  id: number
  shopify_order_id: string
  shopify_order_number: string
  customer_email: string
  character_name: string
  total_price: string
  currency: string
  status: string
  error_message: string | null
  delivered_at: string | null
  created_at: string
  updated_at: string
  delivery_count: string
  delivered_count: string
}

export interface MockDeliveryLog {
  id: number
  order_id: number
  player_id: number
  item_data: Record<string, unknown>
  metafields: Record<string, unknown> | null
  delivery_type: string
  status: string
  error_message: string | null
  delivered_at: string | null
  created_at: string
  player_email?: string
  player_character?: string
}

const now = new Date()
function daysAgo(n: number) {
  const d = new Date(now)
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: 1,
    shopify_order_id: "5001",
    shopify_order_number: "#1001",
    customer_email: "player1@example.com",
    character_name: "ShadowKnight",
    total_price: "2500.00",
    currency: "THB",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(0),
    created_at: daysAgo(0),
    updated_at: daysAgo(0),
    delivery_count: "1",
    delivered_count: "1",
  },
  {
    id: 2,
    shopify_order_id: "5002",
    shopify_order_number: "#1002",
    customer_email: "gamer22@example.com",
    character_name: "MageLord",
    total_price: "799.00",
    currency: "THB",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(0),
    created_at: daysAgo(0),
    updated_at: daysAgo(0),
    delivery_count: "1",
    delivered_count: "1",
  },
  {
    id: 3,
    shopify_order_id: "5003",
    shopify_order_number: "#1003",
    customer_email: "ro_fan@example.com",
    character_name: "AssassinX",
    total_price: "1800.00",
    currency: "THB",
    status: "processing",
    error_message: null,
    delivered_at: null,
    created_at: daysAgo(0),
    updated_at: daysAgo(0),
    delivery_count: "1",
    delivered_count: "0",
  },
  {
    id: 4,
    shopify_order_id: "5004",
    shopify_order_number: "#1004",
    customer_email: "wizard@example.com",
    character_name: "ArchWiz",
    total_price: "299.00",
    currency: "THB",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(1),
    created_at: daysAgo(1),
    updated_at: daysAgo(1),
    delivery_count: "1",
    delivered_count: "1",
  },
  {
    id: 5,
    shopify_order_id: "5005",
    shopify_order_number: "#1005",
    customer_email: "knight99@example.com",
    character_name: "LordKnight99",
    total_price: "3500.00",
    currency: "THB",
    status: "failed",
    error_message: "Character not found",
    delivered_at: null,
    created_at: daysAgo(1),
    updated_at: daysAgo(1),
    delivery_count: "1",
    delivered_count: "0",
  },
  {
    id: 6,
    shopify_order_id: "5006",
    shopify_order_number: "#1006",
    customer_email: "hunter@example.com",
    character_name: "HunterPro",
    total_price: "99.00",
    currency: "THB",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(2),
    created_at: daysAgo(2),
    updated_at: daysAgo(2),
    delivery_count: "1",
    delivered_count: "1",
  },
  {
    id: 7,
    shopify_order_id: "5007",
    shopify_order_number: "#1007",
    customer_email: "priest@example.com",
    character_name: "HighPriest",
    total_price: "2500.00",
    currency: "THB",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(3),
    created_at: daysAgo(3),
    updated_at: daysAgo(3),
    delivery_count: "1",
    delivered_count: "1",
  },
  {
    id: 8,
    shopify_order_id: "5008",
    shopify_order_number: "#1008",
    customer_email: "monk@example.com",
    character_name: "ChampionX",
    total_price: "799.00",
    currency: "THB",
    status: "pending",
    error_message: null,
    delivered_at: null,
    created_at: daysAgo(0),
    updated_at: daysAgo(0),
    delivery_count: "0",
    delivered_count: "0",
  },
]

export const MOCK_DELIVERY_LOGS: MockDeliveryLog[] = [
  {
    id: 1,
    order_id: 1,
    player_id: 1,
    item_data: { product_id: 3, title: "Baphomet Card", quantity: 1 },
    metafields: { item_type: "card", item_id: "4147" },
    delivery_type: "card",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(0),
    created_at: daysAgo(0),
    player_email: "player1@example.com",
    player_character: "ShadowKnight",
  },
  {
    id: 2,
    order_id: 2,
    player_id: 2,
    item_data: { product_id: 2, title: "100,000 Zeny Pack", quantity: 1 },
    metafields: { item_type: "zeny", amount: "100000" },
    delivery_type: "zeny",
    status: "completed",
    error_message: null,
    delivered_at: daysAgo(0),
    created_at: daysAgo(0),
    player_email: "gamer22@example.com",
    player_character: "MageLord",
  },
  {
    id: 3,
    order_id: 3,
    player_id: 3,
    item_data: { product_id: 6, title: "+7 Assassin Dagger [3]", quantity: 1 },
    metafields: { item_type: "equipment", item_id: "1254" },
    delivery_type: "equipment",
    status: "processing",
    error_message: null,
    delivered_at: null,
    created_at: daysAgo(0),
    player_email: "ro_fan@example.com",
    player_character: "AssassinX",
  },
  {
    id: 4,
    order_id: 5,
    player_id: 5,
    item_data: { product_id: 4, title: "Valkyrie Helm [1]", quantity: 1 },
    metafields: { item_type: "equipment", item_id: "5210" },
    delivery_type: "equipment",
    status: "failed",
    error_message: "Character not found",
    delivered_at: null,
    created_at: daysAgo(1),
    player_email: "knight99@example.com",
    player_character: "LordKnight99",
  },
]

export const MOCK_STATS = {
  totalRevenue: 12296,
  ordersToday: 3,
  deliverySuccessRate: 75,
  activePlayers: 7,
  totalOrders: 8,
  completedOrders: 5,
  failedOrders: 1,
  pendingOrders: 2,
}

export const MOCK_REVENUE_DATA = [
  { date: "Mon", revenue: 2500 },
  { date: "Tue", revenue: 3800 },
  { date: "Wed", revenue: 1200 },
  { date: "Thu", revenue: 4500 },
  { date: "Fri", revenue: 2100 },
  { date: "Sat", revenue: 5200 },
  { date: "Sun", revenue: 3296 },
]

export const MOCK_DELIVERY_TYPE_DATA = [
  { name: "Zeny", value: 35 },
  { name: "Cards", value: 25 },
  { name: "Equipment", value: 20 },
  { name: "VIP", value: 20 },
]
