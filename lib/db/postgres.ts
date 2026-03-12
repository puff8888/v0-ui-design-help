import { neon } from "@neondatabase/serverless"

function getSQL() {
  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error("DATABASE_URL is not set")
  }
  return neon(url)
}

export async function query<T = Record<string, unknown>>(
  text: string,
  params?: unknown[]
): Promise<T[]> {
  const sql = getSQL()
  if (params && params.length > 0) {
    let paramIndex = 0
    const parameterized = text.replace(/\$(\d+)/g, () => {
      return `$${++paramIndex}`
    })
    const result = await sql(parameterized, params)
    return result as T[]
  }
  const result = await sql(text)
  return result as T[]
}

export async function queryOne<T = Record<string, unknown>>(
  text: string,
  params?: unknown[]
): Promise<T | null> {
  const rows = await query<T>(text, params)
  return rows[0] ?? null
}
