import mysql from "mysql2/promise"

let pool: mysql.Pool | null = null

function getPool(): mysql.Pool {
  if (!pool) {
    const host = process.env.RATHENA_DB_HOST
    if (!host) {
      throw new Error("RATHENA_DB_HOST is not set")
    }
    pool = mysql.createPool({
      host,
      port: parseInt(process.env.RATHENA_DB_PORT || "3306"),
      user: process.env.RATHENA_DB_USER,
      password: process.env.RATHENA_DB_PASSWORD,
      database: process.env.RATHENA_DB_NAME || "ragnarok",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    })
  }
  return pool
}

/**
 * Add zeny to a character by name.
 * rAthena stores zeny in the `char` table, capped at 2 billion.
 */
export async function addZeny(
  characterName: string,
  amount: number
): Promise<{ success: boolean; message: string }> {
  const db = getPool()
  const [result] = await db.execute<mysql.ResultSetHeader>(
    "UPDATE `char` SET `zeny` = `zeny` + ? WHERE `name` = ? AND `zeny` + ? <= 2000000000",
    [amount, characterName, amount]
  )
  if (result.affectedRows === 0) {
    return {
      success: false,
      message: `Character "${characterName}" not found or zeny would exceed cap`,
    }
  }
  return { success: true, message: `Added ${amount} zeny to ${characterName}` }
}

/**
 * Send an item to a character's mailbox.
 * Uses rAthena's `mail` + `mail_attachments` tables (RODEX mail system).
 */
export async function sendToMailbox(
  characterName: string,
  charId: number,
  itemId: number,
  quantity: number
): Promise<{ success: boolean; message: string }> {
  const db = getPool()
  const conn = await db.getConnection()
  try {
    await conn.beginTransaction()

    const [mailResult] = await conn.execute<mysql.ResultSetHeader>(
      `INSERT INTO \`mail\` (\`send_name\`, \`send_id\`, \`dest_name\`, \`dest_id\`, \`title\`, \`message\`, \`time\`, \`status\`, \`zeny\`, \`type\`)
       VALUES ('Cash Shop', 0, ?, ?, 'Item Purchase', 'Thank you for your purchase!', UNIX_TIMESTAMP(), 0, 0, 0)`,
      [characterName, charId]
    )

    const mailId = mailResult.insertId

    await conn.execute(
      `INSERT INTO \`mail_attachments\` (\`id\`, \`index\`, \`nameid\`, \`amount\`, \`refine\`, \`attribute\`, \`identify\`, \`card0\`, \`card1\`, \`card2\`, \`card3\`, \`unique_id\`)
       VALUES (?, 0, ?, ?, 0, 0, 1, 0, 0, 0, 0, 0)`,
      [mailId, itemId, quantity]
    )

    await conn.commit()
    return {
      success: true,
      message: `Sent ${quantity}x item #${itemId} to ${characterName}'s mailbox`,
    }
  } catch (error) {
    await conn.rollback()
    throw error
  } finally {
    conn.release()
  }
}

/**
 * Activate or extend VIP status for a character.
 * Updates the `login` table for the account that owns this character.
 */
export async function activateVIP(
  characterName: string,
  vipLevel: number,
  durationDays: number
): Promise<{ success: boolean; message: string }> {
  const db = getPool()
  const durationSeconds = durationDays * 86400

  const [result] = await db.execute<mysql.ResultSetHeader>(
    `UPDATE \`login\` SET \`vip_time\` = \`vip_time\` + ?, \`group_id\` = ?
     WHERE \`account_id\` = (SELECT \`account_id\` FROM \`char\` WHERE \`name\` = ? LIMIT 1)`,
    [durationSeconds, vipLevel, characterName]
  )

  if (result.affectedRows === 0) {
    return {
      success: false,
      message: `Could not activate VIP for "${characterName}" - character not found`,
    }
  }
  return {
    success: true,
    message: `Activated VIP level ${vipLevel} for ${durationDays} days for ${characterName}`,
  }
}

/**
 * Look up a character by name, returning char_id and account_id.
 */
export async function findCharacter(
  characterName: string
): Promise<{
  char_id: number
  account_id: number
  name: string
} | null> {
  const db = getPool()
  const [rows] = await db.execute(
    "SELECT `char_id`, `account_id`, `name` FROM `char` WHERE `name` = ? LIMIT 1",
    [characterName]
  )
  const results = rows as Array<{
    char_id: number
    account_id: number
    name: string
  }>
  return results[0] ?? null
}
