import crypto from "crypto"

/**
 * Verify Shopify webhook HMAC-SHA256 signature.
 * The webhook sends a base64-encoded HMAC in the x-shopify-hmac-sha256 header.
 */
export function verifyShopifyHMAC(
  rawBody: string,
  hmacHeader: string,
  secret: string
): boolean {
  const hash = crypto
    .createHmac("sha256", secret)
    .update(rawBody, "utf8")
    .digest("base64")

  // Use timingSafeEqual to prevent timing attacks
  try {
    const hashBuffer = Buffer.from(hash, "base64")
    const headerBuffer = Buffer.from(hmacHeader, "base64")
    if (hashBuffer.length !== headerBuffer.length) return false
    return crypto.timingSafeEqual(hashBuffer, headerBuffer)
  } catch {
    return false
  }
}
