import * as fs from "node:fs";
import * as path from "node:path";

// Bitcoin Price Tomorrow: one exact price + one sentence of reasoning.
// Target: Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026
// (the day after the 6 Dec 16:05 UTC deadline).
//
// Research (5 Dec 2026 ~16:15 UTC, verified across Finnhub/Binance,
// CoinGlass, Reuters, CoinGecko): BTC ~$42,060 after a capitulation day
// (open $51,415.51, intraday low $40,832.87, -18.2% on the day;
// Dec 4 close $45,500, Dec 4 low $42,000). Trigger: US quantum-encryption
// warning, ~$3.6-3.8B liquidations. Price already bounced ~5% off the
// $40,833 low and is basing above $42,000.
const entry =
  "BTC closes at $44,000 on 7 Dec 2026: the $40,833 capitulation low holds, buyers defend $42,000, and a 38% retracement of the $51,415 to $40,833 drop lands near $44,000, just under the $45,500 Friday close.";

if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} outside gate 1-280`);
}
// Exactly one called price, up front: "BTC closes at $44,000 on 7 Dec 2026: ..."
// (other $ figures later in the sentence are named levels, not calls).
if (!/^BTC closes at \$\d{1,3}(,\d{3})* on 7 Dec 2026: /.test(entry)) {
  throw new Error("entry does not open with exactly one called price");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
