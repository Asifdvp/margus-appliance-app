// Server-only by construction: TELEGRAM_BOT_TOKEN is not NEXT_PUBLIC_, so it
// is undefined in any client bundle and the send would fail closed. (An
// `import "server-only"` guard would make that structural, but the package
// isn't a dependency here and isn't worth adding for it.)

const TIMEOUT_MS = 10_000;
const TELEGRAM_MAX_CHARS = 4096;

type SendResult = { ok: true } | { ok: false; reason: string };

async function post(
  token: string,
  chatId: string,
  text: string,
  markdown: boolean,
): Promise<SendResult> {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      ...(markdown ? { parse_mode: "Markdown" } : {}),
    }),
    // Without this, undici waits 300s and holds the request open.
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (res.ok) return { ok: true };

  // The reason lives in the body, not the status — "can't parse entities"
  // reads very differently from "chat not found" or "unauthorized".
  const body = await res.text().catch(() => "");
  return { ok: false, reason: `HTTP ${res.status} ${body}`.trim() };
}

/**
 * Sends a lead to Telegram. Never throws. Returns true only on confirmed
 * delivery.
 *
 * Both form routes previously awaited a bare fetch with no timeout and no
 * catch, so a rotated token, an outage or a hung connection lost the enquiry
 * outright — no record anywhere, and the customer saw a generic error.
 *
 * `recoveryLine` is the only thing written to the server log on failure, and
 * it should carry just enough to call the person back (name and phone). The
 * full message body is deliberately not logged: /privacy-policy tells people
 * their details go to Telegram and are kept only as long as needed to answer
 * them, and an unbounded plaintext log of every failed submission would be a
 * second store that promise does not cover.
 */
export async function sendLeadToTelegram(
  text: string,
  recoveryLine: string,
): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error(`[LEAD NOT SENT] Telegram credentials missing — ${recoveryLine}`);
    return false;
  }

  const body =
    text.length > TELEGRAM_MAX_CHARS ? text.slice(0, TELEGRAM_MAX_CHARS - 1) : text;

  try {
    const first = await post(token, chatId, body, true);
    if (first.ok) return true;

    // Legacy Markdown rejects the whole message over one unbalanced *, _, `
    // or [ — an email such as john_smith@gmail.com is enough. Retry as plain
    // text so formatting is what degrades, not delivery.
    const retry = await post(token, chatId, body, false);
    if (retry.ok) {
      console.warn(`[LEAD SENT UNFORMATTED] ${first.reason}`);
      return true;
    }

    console.error(
      `[LEAD NOT SENT] ${retry.reason} (first attempt: ${first.reason}) — ${recoveryLine}`,
    );
    return false;
  } catch (err) {
    // Second argument, not interpolation: String(err) on undici collapses
    // every network failure to "TypeError: fetch failed" and drops the cause.
    console.error(`[LEAD NOT SENT] ${recoveryLine} —`, err);
    return false;
  }
}
