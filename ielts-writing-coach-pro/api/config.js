// Public settings the page needs at load time (no secrets here).
import { handler, env } from "./_lib/server.js";
import { xenditIsTest } from "./_lib/xendit.js";

const QRIS = ["midtrans", "dana", "xendit"];
const provider = () => { const p = process.env.QRIS_PROVIDER?.trim().toLowerCase(); return QRIS.includes(p) ? p : "midtrans"; };

export default handler(["GET"], async () => ({
  supabaseUrl: env("SUPABASE_URL"),
  supabaseAnonKey: env("SUPABASE_ANON_KEY"),
  paypalClientId: process.env.PAYPAL_CLIENT_ID || null,
  // Which provider makes QRIS codes: QRIS_PROVIDER=xendit, dana or midtrans (default midtrans).
  qrisProvider: provider(),
  qrisProduction: { midtrans: process.env.MIDTRANS_IS_PRODUCTION?.trim() === "true", dana: process.env.DANA_ENV?.trim().toLowerCase() === "production", xendit: !!process.env.XENDIT_SECRET_KEY?.trim() && !xenditIsTest() }[provider()],
}));
