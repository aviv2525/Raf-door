import { isIP } from "node:net";

// Keep the last two accepted submissions. Redis provides the clock and runs
// the check and update atomically across all function instances.
const slidingWindow = `
  local time = redis.call("TIME")
  local now = tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
  local oldest = redis.call("LINDEX", KEYS[1], 1)
  if oldest then
    local remaining = 60000 - (now - tonumber(oldest))
    if remaining > 0 then
      return math.ceil(remaining / 1000)
    end
  end
  redis.call("LPUSH", KEYS[1], now)
  redis.call("LTRIM", KEYS[1], 0, 1)
  redis.call("PEXPIRE", KEYS[1], 60000)
  return 0
`;

export async function leadRetryAfter(request: Request): Promise<number> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    if (!url && !token && process.env.NODE_ENV === "development" && !process.env.VERCEL) {
      return 0;
    }
    throw new Error("Lead rate limit storage is not configured");
  }

  const ip = request.headers.get("x-vercel-forwarded-for")?.trim() ?? "";
  const client = isIP(ip) ? ip : "unknown";
  const key = `rafidoors:${process.env.VERCEL_ENV ?? "local"}:lead:${client}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["EVAL", slidingWindow, 1, key]),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });

  if (!response.ok) throw new Error("Lead rate limit request failed");

  const { result } = await response.json();
  if (typeof result !== "number" || !Number.isInteger(result) || result < 0 || result > 60) {
    throw new Error("Invalid lead rate limit response");
  }
  return result;
}
