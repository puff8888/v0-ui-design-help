-- Create tables for the Ragnarok Shop Next.js application
-- Target: Neon PostgreSQL

CREATE TABLE IF NOT EXISTS game_orders (
  id SERIAL PRIMARY KEY,
  shopify_order_id VARCHAR(255) UNIQUE NOT NULL,
  shopify_order_number VARCHAR(50),
  customer_email VARCHAR(255),
  character_name VARCHAR(30),
  total_price DECIMAL(10,2) NOT NULL DEFAULT 0,
  currency VARCHAR(3) NOT NULL DEFAULT 'THB',
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  raw_data JSONB,
  error_message TEXT,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS players (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  account_id INTEGER NOT NULL DEFAULT 0,
  char_id INTEGER,
  character_name VARCHAR(30),
  total_spent DECIMAL(10,2) NOT NULL DEFAULT 0,
  order_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS delivery_logs (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES game_orders(id),
  player_id INTEGER REFERENCES players(id),
  item_data JSONB NOT NULL DEFAULT '{}',
  metafields JSONB,
  delivery_type VARCHAR(20) NOT NULL DEFAULT 'unknown',
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  error_message TEXT,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_game_orders_status ON game_orders(status);
CREATE INDEX IF NOT EXISTS idx_game_orders_created_at ON game_orders(created_at);
CREATE INDEX IF NOT EXISTS idx_game_orders_character ON game_orders(character_name);
CREATE INDEX IF NOT EXISTS idx_delivery_logs_order_id ON delivery_logs(order_id);
CREATE INDEX IF NOT EXISTS idx_delivery_logs_status ON delivery_logs(status);
CREATE INDEX IF NOT EXISTS idx_players_email ON players(email);
