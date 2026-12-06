const TIMEOUT_MS = 10_000;

/**
 * Sends a lead to Telegram. Never throws.
 *
 * Returns true only when Telegram confirmed receipt.
 *
 * On every failure path the lead's own text is written to the server log,
 * because nothing else on this site records it. Both form routes previously
 * awaited a bare fetch with no timeout and no catch: a missing or rotated
 * bot token, a Telegram outage or a hung connection meant the enquiry was
 * gone for good, the customer saw a generic error, and the owner had no way
 * to know it had happened. `pm2 logs margus-app` can now recover the name
 * and phone number from a failed submission.
 */
export async function sendLeadToTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error(`[LEAD NOT SENT] Telegram credentials missing\n${text}`);
    return false;
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
      // Without this, undici waits 300s and the page render is held open.
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (res.ok) return true;

    console.error(`[LEAD NOT SENT] Telegram returned ${res.status}\n${text}`);
    return false;
  } catch (err) {
    console.error(`[LEAD NOT SENT] ${String(err)}\n${text}`);
    return false;
  }
}
