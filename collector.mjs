// Generated from the tracker page: the same scanning code and labels, run once per GitHub Actions job.
import fs from "node:fs";
const ls = { get() { return null; }, set() {} };
const short = a => a.slice(0, 6) + "…" + a.slice(-4);
let paused = false; function schedule() {} function chips() {} function refreshStatus() {}
const ui = { live: true };
const LBL = JSON.parse(fs.readFileSync(new URL("./labels.json", import.meta.url), "utf8"));
const DEFAULT_WATCH = `0xb83de012dba672c76a7dbbbf3e459cb59d7d6e36 Шорт-корзина 1
0x5b5d51203a0f9079f8aeb098a6523a13f298c060 Шорт-корзина 2
0xed0c6079229e2d407672a117c22b62064f4a4312 Связан с шорт-корзинами`;
const HL_API = "https://api.hyperliquid.xyz/info";
const API = HL_API;
const K = { legs: "whl_legs_v1", watch: "whl_watch_v1", labels: "whl_labels_v1", ui: "whl_ui_v1" };
const KEEP_MS = 7 * 24 * 3600e3, LOCAL_MS = 48 * 3600e3, KEEP_MIN = 100e3, WATCH_MIN = 10e3, MAX_LEGS = 60000, LOCAL_MAX = 8000;
const TRANSFER = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
const ISSUE = "0xcb8241adb0c3fdb35b70c24ce35c5eb0c17af7431c99f827d44a445ca624176a";
const REDEEM = "0x702d5967f45f6513a38ffc42d6ba9bf230bd40e8f53b16363c7eb4fd2deb9a44";
const MSG_SENT = "0x8c5261668696ce22758910d05bab8f186d6eb247ceac2af2e82c7dc17669b036";
const ZERO = "0x0000000000000000000000000000000000000000";
const CCTP_MT = { eth: ["0x81d40f21f12a8f0e3252bccb954d722d4c464b64", "0x0a992d191deec32afe36203ad87d7d289a738f81"], arb: ["0x81d40f21f12a8f0e3252bccb954d722d4c464b64", "0xc30362313fbba5cf9163f0bb16a0e01f01a896ca"], base: ["0x81d40f21f12a8f0e3252bccb954d722d4c464b64", "0xad09780d193884d503182ad4588450c416d6f9d4"], hevm: ["0x81d40f21f12a8f0e3252bccb954d722d4c464b64"] };
const DOMAINS = {0:"Ethereum",1:"Avalanche",2:"Optimism",3:"Arbitrum",5:"Solana",6:"Base",7:"Polygon",8:"Sui",9:"Aptos",10:"Unichain",11:"Linea",12:"Codex",13:"Sonic",14:"World Chain",15:"Monad",16:"Sei",17:"BNB Chain",18:"XDC",19:"Hyperliquid",21:"Ink",22:"Plume"};
const CHAINS = {
  eth:  { name: "Ethereum", rpc: ["https://ethereum-rpc.publicnode.com", "https://eth.drpc.org", "https://1rpc.io/eth"], ex: "https://etherscan.io", bt: 12, poll: 15000, span: 20, back: 50, native: { sym: "ETH", p: "ETH", back: 6, batch: 3 }, code: "e" },
  arb:  { name: "Arbitrum", rpc: ["https://arb1.arbitrum.io/rpc", "https://arbitrum.drpc.org"], ex: "https://arbiscan.io", bt: 0.25, poll: 20000, span: 400, back: 2400, code: "a" },
  base: { name: "Base", rpc: ["https://base-rpc.publicnode.com", "https://base.drpc.org", "https://mainnet.base.org"], ex: "https://basescan.org", bt: 2, poll: 20000, span: 100, back: 300, code: "b" },
  hevm: { name: "HyperEVM", rpc: ["https://rpc.hyperliquid.xyz/evm", "https://rpc.hypurrscan.io", "https://hyperliquid-json-rpc.stakely.io"], ex: "https://hyperevmscan.io", bt: 1, poll: 20000, span: 300, back: 600, native: { sym: "HYPE", p: "HYPE", back: 600, batch: 20 }, code: "y" },
};
const CORE = { name: "HyperCore", ex: "https://hypurrscan.io" };
/* [address, symbol, decimals, price key, group] ; price key: USD, EUR, cg:<id>, a HL coin, or HL coin/1000 */
const TOKENS = {
  eth: [["0xdac17f958d2ee523a2206206994597c13d831ec7","USDT",6,"USD","st"],["0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48","USDC",6,"USD","st"],["0x6b175474e89094c44da98b954eedeac495271d0f","DAI",18,"USD","st"],["0x4c9edd5852cd905f086c759e8383e09bff1e68b3","USDe",18,"USD","st"],["0xdc035d45d973e3ec169d2276ddab16f1e407384f","USDS",18,"USD","st"],["0x6c3ea9036406852006290770bedfcaba0e23a0e8","PYUSD",6,"USD","st"],["0x8292bb45bf1ee4d140127049757c2e0ff06317ed","RLUSD",18,"USD","st"],["0xc5f0f7b66764f6ec8c8dff7ba683102295e16409","FDUSD",18,"USD","st"],["0x9d39a5de30e57443bff2a8307a4256c8797a3497","sUSDe",18,"cg:ethena-staked-usde","st"],
        ["0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2","WETH",18,"ETH","eth"],["0xae7ab96520de3a18e5e111b5eaab095312d7fe84","stETH",18,"ETH","eth"],["0x7f39c581f595b53c5cb19bd0b3f8da6c935e2ca0","wstETH",18,"cg:wrapped-steth","eth"],["0x2260fac5e5542a773aa44fbcfedf7c193bc2c599","WBTC",8,"BTC","btc"],["0xcbb7c0000ab88b473b1f5afd9ef808440eed33bf","cbBTC",8,"BTC","btc"],
        ["0x514910771af9ca656af840dff83e8264ecf986ca","LINK",18,"LINK","oth"],["0x1f9840a85d5af5bf1d1762f925bdaddc4201f984","UNI",18,"UNI","oth"],["0xfaba6f8e4a5e8ab82f62fe7c39859fa577269be3","ONDO",18,"ONDO","oth"],["0x6982508145454ce325ddbe47a25d4ec3d2311933","PEPE",18,"kPEPE/1000","oth"],["0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9","AAVE",18,"AAVE","oth"],["0x57e114b691db790c35207b2e685d4a43181e6061","ENA",18,"ENA","oth"],["0x95ad61b0a150d79219dcf64e1e6cc01f0b64c4ce","SHIB",18,"kSHIB/1000","oth"]],
  arb: [["0xaf88d065e77c8cc2239327c5edb3a432268e5831","USDC",6,"USD","st"],["0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9","USDT0",6,"USD","st"],["0xff970a61a04b1ca14834a43f5de4533ebddb5cc8","USDC.e",6,"USD","st"],["0x82af49447d8a07e3bd95bd0d56f35241523fbab1","WETH",18,"ETH","eth"],["0x5979d7b546e38e414f7e9822514be443a4800529","wstETH",18,"cg:wrapped-steth","eth"],["0x2f2a2543b76a4166549f7aab2e75bef0aefc5b0f","WBTC",8,"BTC","btc"],["0xcbb7c0000ab88b473b1f5afd9ef808440eed33bf","cbBTC",8,"BTC","btc"],["0x912ce59144191c1204e64559fe8253a0e49e6548","ARB",18,"ARB","oth"],["0xfc5a1a6eb076a2c7ad06ed22c90d7e710e35ad0a","GMX",18,"GMX","oth"]],
  base: [["0x833589fcd6edb6e08f4c7c32d4f71b54bda02913","USDC",6,"USD","st"],["0xfde4c96c8593536e31f229ea8f37b2ada2699bb2","USDT",6,"USD","st"],["0x50c5725949a6f0c72e6c4a641f24049a917db0cb","DAI",18,"USD","st"],["0x60a3e35cc302bfa44cb288bc5a4f316fdb1adb42","EURC",6,"cg:euro-coin","st"],["0x4200000000000000000000000000000000000006","WETH",18,"ETH","eth"],["0x2ae3f1ec7f1f5012cfeab0185bfc7aa3cf0dec22","cbETH",18,"cg:coinbase-wrapped-staked-eth","eth"],["0xc1cba3fcea344f92d9239c08c0568f6f2f0ee452","wstETH",18,"cg:wrapped-steth","eth"],["0xcbb7c0000ab88b473b1f5afd9ef808440eed33bf","cbBTC",8,"BTC","btc"],["0x940181a94a35a4569e4529a3cdfb74e38fd98631","AERO",18,"AERO","oth"],["0x0b3e328455c4059eeb9e3f84b5543f74e24e7e1b","VIRTUAL",18,"VIRTUAL","oth"]],
  hevm: [["0xb8ce59fc3717ada4c02eadf9682a9e934f625ebb","USDT0",6,"USD","st"],["0xb88339cb7199b77e23db6e890353e22632ba630f","USDC",6,"USD","st"],["0x111111a1a0667d36bd57c0a9f569b98057111111","USDH",6,"USD","st"],["0x5555555555555555555555555555555555555555","WHYPE",18,"HYPE","hype"],["0xfd739d4e423301ce9385c1fb8850539d657c296d","kHYPE",18,"HYPE","hype"],["0x9fdbda0a5e284c32744d2f17ee5c74b284993463","UBTC",8,"BTC","btc"],["0xbe6727b535545c67d5caa73dea54865b92cf7907","UETH",18,"ETH","eth"],["0x068f321fa8fb9f0d135f290ef6a3e2813e1c8a29","USOL",9,"SOL","oth"]],
};
const OFT = new Set(["arb:0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9", "hevm:0xb8ce59fc3717ada4c02eadf9682a9e934f625ebb"]);
const GROUPS = [["st", "Стейблкоины", "USDT, USDC, DAI, USDe и другие"], ["eth", "ETH", "ETH, WETH, stETH, wstETH, cbETH"], ["btc", "BTC", "WBTC, cbBTC, UBTC"], ["hype", "HYPE", "HYPE, WHYPE, kHYPE"], ["oth", "Остальные токены", "LINK, UNI, ARB, AAVE, ENA и другие"]];
const KINDS = { exploit: ["Взлом или фишинг", "burn"], hl: ["Hyperliquid", "hl"], mint: ["Выпуск", "mint"], burn: ["Сжигание", "burn"], cex_in: ["На биржу", "in"], cex_out: ["С биржи", "out"], cex_cex: ["Между биржами", ""], bridge: ["Мост", ""], w2w: ["Между кошельками", ""], defi: ["DeFi", ""], cex_int: ["Внутри биржи", ""] };
const KIND_ORDER = ["exploit", "hl", "mint", "burn", "cex_in", "cex_out", "cex_cex", "bridge", "w2w", "defi", "cex_int"];
const CAT_NAME = { x: "биржа", d: "адрес пополнения", i: "эмитент", f: "фонд", b: "мост", p: "протокол", h: "Hyperliquid", u: "", w: "отслеживается", k: "контракт", e: "взлом или фишинг" };

/* ---------- labels ---------- */
const LMAP = new Map();
(() => { for (const s of LBL.a.split(";")) { const a = "0x" + s.slice(0, 40), c = s[40], rest = s.slice(41).split(","); LMAP.set(a, { c, n: LBL.n[+rest[0]], ch: rest[1] || "" }); } })();
let USER_LABELS = new Map(), WATCH = new Map();
const UCAT = { "биржа": "x", "exchange": "x", "cex": "x", "фонд": "f", "fund": "f", "мост": "b", "bridge": "b" };
function parseLines(txt, withCat) { const out = new Map(); for (const line of (txt || "").split(/\n/)) { const m = line.trim().match(/^(0x[0-9a-fA-F]{40})\s*(.*)$/); if (!m) continue; let rest = m[2].trim(), c = "u"; if (withCat) { const w = rest.split(/\s+/)[0]?.toLowerCase(); if (UCAT[w]) { c = UCAT[w]; rest = rest.slice(w.length).trim(); } else if (w === "другое" || w === "other") rest = rest.slice(w.length).trim(); } out.set(m[1].toLowerCase(), { c, n: rest || short(m[1]) }); } return out; }
function isHlSys(a) { return a === "0x2222222222222222222222222222222222222222" || a === "0x3333333333333333333333333333333333333333" || /^0x20{30,38}[0-9a-f]{1,8}$/.test(a) && a !== "0x2000000000000000000000000000000000000000" || a === "0x2000000000000000000000000000000000000000"; }
function label(a, chain) {
  if (!a) return null;
  if (a === ZERO) return { c: "z", n: "нулевой адрес" };
  const u = USER_LABELS.get(a); if (u) return u;
  if (chain === "hevm" && isHlSys(a)) return { c: "h", n: "HyperCore" };
  const l = LMAP.get(a);
  if (l) {
    if (labelHere(l, chain)) return l;
    /* exchange, fund and exploit wallets are mostly plain addresses (EOA) that work on every EVM chain;
       the label is carried over unless the address turns out to be a contract on this chain */
    if ("xfie".includes(l.c) && CODE.get(chain + ":" + a) !== 1) return l;
  }
  const w = WATCH.get(a); if (w) return { c: "w", n: w.n };
  if (CODE.get(chain + ":" + a) === 1) return { c: "k", n: "" };
  return null;
}
/* unknown addresses are checked once: contracts (pools, routers, vaults) turn "between wallets" into DeFi.
   Smart accounts (EIP-7702) and Safe multisigs stay wallets. */
const SAFE_PREFIX = "0x608060405273ffffffffffffffffffffffffffffffffffffffff600054167fa619486e";
const CODE = new Map(Object.entries(ls.get("whl_code_v1") || {}));
async function checkCode(chain, legs) {
  const cand = new Set();
  for (const l of legs) for (const a of [l.from, l.to]) { if (!a.startsWith("0x") || a === ZERO || CODE.has(chain + ":" + a)) continue; if (foreignLabel(a, chain) || (l.kind === "w2w" && !label(a, chain))) cand.add(a); }
  const need = [...cand];
  for (let i = 0; i < need.length; i += 40) {
    const part = need.slice(i, i + 40);
    try { const codes = await rpc(chain, "eth_getCode", null, part.map(a => [a, "latest"]));
      part.forEach((a, k) => { const c = codes[k] || "0x"; CODE.set(chain + ":" + a, c.length <= 2 || c.startsWith("0xef0100") || c.startsWith(SAFE_PREFIX) ? 0 : 1); });
    } catch (e) { return; }
  }
  if (need.length) { for (const l of legs) classify(l); if (CODE.size > 30000) { const keep = [...CODE].slice(-20000); CODE.clear(); keep.forEach(([k, v]) => CODE.set(k, v)); } ls.set("whl_code_v1", Object.fromEntries(CODE)); }
}
function labelHere(l, chain) { return l.ch ? l.ch.includes(CHAINS[chain]?.code || "-") : chain === "eth"; }
const foreignLabel = (a, chain) => { const l = LMAP.get(a); return l && "xfie".includes(l.c) && !labelHere(l, chain) && !USER_LABELS.has(a); };
const exName = l => l && (l.c === "x" || l.c === "d") ? l.n : null;

/* ---------- prices ---------- */
let MIDS = {}, CG = {};
async function loadPrices() {
  try { const r = await fetch(HL_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "allMids" }) }); if (r.ok) MIDS = await r.json(); } catch (e) {}
  try { const r = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=wrapped-steth,coinbase-wrapped-staked-eth,ethena-staked-usde,euro-coin&vs_currencies=usd"); if (r.ok) { const j = await r.json(); for (const k in j) CG[k] = j[k].usd; } } catch (e) {}
}
function price(key) {
  if (key === "USD") return 1;
  if (key.startsWith("cg:")) { const v = CG[key.slice(3)]; if (v) return v; if (key.includes("steth")) return price("ETH") * 1.22; if (key.includes("cbeth")) return price("ETH") * 1.1; if (key.includes("usde")) return 1.2; if (key.includes("euro")) return 1.08; return 0; }
  if (key.endsWith("/1000")) return (+MIDS[key.slice(0, -5)] || 0) / 1000;
  return +MIDS[key] || 0;
}
const CORE_PX = { USDC: "USD", USDT0: "USD", USDH: "USD", USDE: "USD", UBTC: "BTC", UETH: "ETH", USOL: "SOL", HYPE: "HYPE" };
const CORE_GRP = { USDC: "st", USDT0: "st", USDH: "st", USDE: "st", UBTC: "btc", UETH: "eth", HYPE: "hype" };

/* ---------- storage ---------- */
let LEGS = new Map();   // id -> leg
const CURSOR = {}, HEAD = {}, LAG = {}, ERRS = {}, STARTED = Date.now();
/* in memory: up to 7 days (the collector's history); in this browser's storage: the last 48 hours only, it is small */
function saveLegs() { const cut = Date.now() - KEEP_MS; let arr = [...LEGS.values()].filter(l => l.ts >= cut).sort((a, b) => b.ts - a.ts).slice(0, MAX_LEGS); LEGS = new Map(arr.map(l => [l.id, l]));
  const lc = Date.now() - LOCAL_MS; ls.set(K.legs, arr.filter(l => l.ts >= lc).slice(0, LOCAL_MAX)); }
function loadLegs() { const arr = ls.get(K.legs) || []; const cut = Date.now() - KEEP_MS; for (const l of arr) if (l.ts >= cut && l.ts <= Date.now() + 60e3) LEGS.set(l.id, l); }
const firstTs = () => { let m = Infinity; for (const l of LEGS.values()) m = Math.min(m, l.ts); return m; };

/* ---------- rpc ---------- */
const rpcIdx = {}, NO_LOGS = new Set();
/* Free public nodes differ: some refuse wide eth_getLogs ranges or want a key. Such a node is skipped for logs from then on;
   "too many results" makes the caller narrow the block range instead. */
const TOO_MANY = /more than|too many|10000 results|response size|query returned|result window/i;
const NOT_FOR_LOGS = /ranges over|block range|archive|personal token|free plan|upgrade|not supported/i;
async function rpc(chain, method, params, batch) {
  const C = CHAINS[chain]; let lastErr;
  for (let k = 0; k < C.rpc.length * 2; k++) {
    const i = ((rpcIdx[chain] || 0) + k) % C.rpc.length, url = C.rpc[i];
    if (method === "eth_getLogs" && NO_LOGS.has(url) && NO_LOGS.size < C.rpc.length) continue;
    try {
      const body = batch ? batch.map((p, n) => ({ jsonrpc: "2.0", id: n, method, params: p })) : { jsonrpc: "2.0", id: 1, method, params };
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(25000) });
      const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) {}
      const errMsg = !j ? "HTTP " + r.status : Array.isArray(j) ? (j.find(x => x.error)?.error?.message || "") : (j.error ? (j.error.message || JSON.stringify(j.error)) : j.message && !("result" in j) ? j.message : "");
      if (errMsg || !r.ok) {
        const m = errMsg || "HTTP " + r.status;
        if (method === "eth_getLogs" && TOO_MANY.test(m)) { const e = new Error(m); e.narrow = true; throw e; }
        if (method === "eth_getLogs" && NOT_FOR_LOGS.test(m)) { NO_LOGS.add(url); lastErr = new Error(m); continue; }
        throw new Error(m);
      }
      rpcIdx[chain] = i;
      if (batch) { if (!Array.isArray(j)) throw new Error("batch"); j.sort((a, b) => a.id - b.id); return j.map(x => x.result); }
      return j.result;
    } catch (e) { lastErr = e; if (e.narrow) throw e; await sleep(400 * (k + 1)); }
  }
  throw lastErr;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hex = n => "0x" + n.toString(16);
const topicAddr = t => "0x" + t.slice(26).toLowerCase();
function units(v, dec) { const b = BigInt(v); const d = 10n ** BigInt(Math.max(0, dec - 6)); return Number(b / d) / 10 ** Math.min(dec, 6); }

/* ---------- classification ---------- */
function classify(leg) {
  const fL = label(leg.from, leg.chain), tL = label(leg.to, leg.chain);
  if (leg.cctp != null) { if (leg.cctp === 19 || leg.chain === "hevm") return leg.kind = "hl"; return leg.kind = "bridge"; }
  if (leg.chain === "core") return leg.kind = leg.hl ? "hl" : (exName(tL) && !exName(fL) ? "cex_in" : exName(fL) && !exName(tL) ? "cex_out" : "w2w");
  if (leg.from === ZERO || leg.to === ZERO || leg.mint) {
    if (OFT.has(leg.chain + ":" + leg.tok)) return leg.kind = "bridge";
    if (leg.chain === "hevm" && leg.sym !== "USDH") return leg.kind = leg.grp === "hype" ? "defi" : "bridge";
    if (leg.grp !== "st" && leg.grp !== "btc") return leg.kind = "defi";
    return leg.kind = (leg.from === ZERO || leg.mint === "mint") ? "mint" : "burn";
  }
  if ((fL && fL.c === "h") || (tL && tL.c === "h")) return leg.kind = "hl";
  if ((fL && fL.c === "e") || (tL && tL.c === "e")) return leg.kind = "exploit";
  const fe = exName(fL), te = exName(tL);
  if (fe && te) return leg.kind = fe === te ? "cex_int" : "cex_cex";
  if (te) return leg.kind = "cex_in";
  if (fe) return leg.kind = "cex_out";
  if ((fL && fL.c === "b") || (tL && tL.c === "b")) return leg.kind = "bridge";
  if ((fL && (fL.c === "p" || fL.c === "k")) || (tL && (tL.c === "p" || tL.c === "k"))) return leg.kind = "defi";
  return leg.kind = "w2w";
}
/* direction of a Hyperliquid leg: "in" = money goes towards Hyperliquid (or towards HyperCore on HyperEVM) */
const hlDir = l => { if (l.chain === "core") return l.dir;
  if (l.cctp != null) return l.chain === "hevm" ? (l.from === ZERO ? "in" : "out") : (l.to === ZERO ? "in" : "out");
  const tL = label(l.to, l.chain); return tL && tL.c === "h" ? "in" : "out"; };
function hlText(l) {
  const d = hlDir(l);
  if (l.chain === "core") return l.note ? "HyperCore → HyperEVM" : d === "in" ? "На Hyperliquid" : "С Hyperliquid";
  if (l.chain === "hevm") { if (l.cctp != null) return d === "in" ? "На Hyperliquid из " + (DOMAINS[l.cctp] || "домена " + l.cctp) : "С Hyperliquid в " + (DOMAINS[l.cctp] || "домен " + l.cctp); return d === "in" ? "HyperEVM → HyperCore" : "HyperCore → HyperEVM"; }
  return d === "in" ? "На Hyperliquid" : "С Hyperliquid"; }
function keep(leg) { return leg.usd >= KEEP_MIN || (leg.usd >= WATCH_MIN && (WATCH.has(leg.from) || WATCH.has(leg.to))); }

/* ---------- chain scanning ---------- */
async function scanChain(chain) {
  const C = CHAINS[chain];
  const head = parseInt(await rpc(chain, "eth_blockNumber", []), 16);
  const hb = await rpc(chain, "eth_getBlockByNumber", [hex(head), false]);
  const headTs = parseInt(hb.timestamp, 16) * 1000;
  HEAD[chain] = { n: head, ts: headTs, at: Date.now() };
  if (CURSOR[chain] == null || head - CURSOR[chain] > C.back * 3) CURSOR[chain] = head - C.back;
  const toks = TOKENS[chain], tmap = new Map(toks.map(t => [t[0], t]));
  let span = C.span;
  while (CURSOR[chain] < head) {
    if (globalThis.STOP_AT && Date.now() > globalThis.STOP_AT) break;   /* collector's time budget; progress so far is kept */
    const from = CURSOR[chain] + 1, to = Math.min(head, from + span - 1);
    let logs, mt;
    try {
      [logs, mt] = await Promise.all([
        rpc(chain, "eth_getLogs", [{ address: toks.map(t => t[0]), topics: [[TRANSFER, ISSUE, REDEEM]], fromBlock: hex(from), toBlock: hex(to) }]),
        rpc(chain, "eth_getLogs", [{ address: CCTP_MT[chain], fromBlock: hex(from), toBlock: hex(to) }]),
      ]);
    } catch (e) { if (e.narrow && span > 5) { span = Math.max(5, span >> 1); continue; } throw e; }
    const cctp = new Map();
    for (const l of mt || []) { if (l.topics[0] === MSG_SENT) { const m = l.data.slice(130); cctp.set(l.transactionHash, parseInt(m.slice(16, 24), 16)); } else if (l.data.length >= 66) cctp.set(l.transactionHash, parseInt(l.data.slice(2, 66), 16)); }
    let fromTs = headTs - (head - from) * C.bt * 1000;
    try { const fb = await rpc(chain, "eth_getBlockByNumber", [hex(from), false]); if (fb) fromTs = parseInt(fb.timestamp, 16) * 1000; } catch (e) {}
    const tsOf = (bn, l) => { const t = l && l.blockTimestamp ? parseInt(l.blockTimestamp, 16) * 1000 : 0;
      if (t > 1.6e12) return t; return head > from ? fromTs + (bn - from) * (headTs - fromTs) / (head - from) : headTs; };
    let added = 0; const fresh = [];
    for (const l of logs || []) {
      const t = tmap.get(l.address.toLowerCase()); if (!t) continue;
      const bn = parseInt(l.blockNumber, 16);
      let leg;
      if (l.topics[0] === TRANSFER) { if (l.topics.length < 3) continue; leg = { from: topicAddr(l.topics[1]), to: topicAddr(l.topics[2]), raw: l.data.slice(0, 66) }; }
      else if (l.topics[0] === ISSUE) leg = { from: ZERO, to: "0x5754284f345afc66a98fbb0a0afe71e0f007b949", raw: l.data.slice(0, 66), mint: "mint" };
      else if (l.topics[0] === REDEEM) leg = { from: "0x5754284f345afc66a98fbb0a0afe71e0f007b949", to: ZERO, raw: l.data.slice(0, 66), mint: "burn" };
      else continue;
      if (!leg.raw || leg.raw === "0x") continue;
      const amt = units(leg.raw, t[2]), usd = amt * price(t[3]);
      Object.assign(leg, { id: chain + ":" + l.transactionHash + ":" + parseInt(l.logIndex, 16), chain, tx: l.transactionHash, bn, ts: tsOf(bn, l), tok: t[0], sym: t[1], grp: t[4], amt, usd });
      delete leg.raw;
      if (!keep(leg) || LEGS.has(leg.id)) continue;
      if (leg.sym === "USDC" && cctp.has(leg.tx) && (leg.from === ZERO || leg.to === ZERO)) leg.cctp = cctp.get(leg.tx);
      classify(leg); LEGS.set(leg.id, leg); fresh.push(leg); added++;
    }
    if (C.native) {
      const nb = Math.min(to - from + 1, C.native.back);
      const batches = []; for (let s = to - nb + 1; s <= to; s += C.native.batch) { const ns = []; for (let b = s; b < Math.min(to + 1, s + C.native.batch); b++) ns.push([hex(b), true]); batches.push(ns); }
      /* full blocks are heavy: fetch a few batches at once (the collector raises this) */
      const par = C.native.par || 1;
      for (let i = 0; i < batches.length; i += par) {
        const results = await Promise.all(batches.slice(i, i + par).map(ns => rpc(chain, "eth_getBlockByNumber", null, ns)));
        for (const blocks of results) for (const b of blocks) { if (!b) continue; const ts = parseInt(b.timestamp, 16) * 1000;
          for (const x of b.transactions) { if (!x.value || x.value === "0x0" || !x.to) continue; const amt = units(x.value, 18), usd = amt * price(C.native.p);
            const leg = { id: chain + ":" + x.hash + ":n", chain, tx: x.hash, bn: parseInt(b.number, 16), ts, from: x.from.toLowerCase(), to: x.to.toLowerCase(), tok: "native", sym: C.native.sym, grp: chain === "eth" ? "eth" : "hype", amt, usd };
            if (!keep(leg) || LEGS.has(leg.id)) continue; classify(leg); LEGS.set(leg.id, leg); fresh.push(leg); added++; } }
      }
    }
    await checkCode(chain, fresh);
    CURSOR[chain] = to;
    if (globalThis.ON_CHUNK) globalThis.ON_CHUNK(chain, from, to, head, added);
    if (added) schedule();
  }
  LAG[chain] = Math.max(0, (Date.now() - headTs) / 1000);
}
async function chainLoop(chain) {
  for (;;) {
    if (!paused && ui.live) { try { await scanChain(chain); ERRS[chain] = null; } catch (e) { ERRS[chain] = e.message || String(e); } chips(); refreshStatus(); }
    await sleep(CHAINS[chain].poll);
  }
}

/* ---------- compact storage format shared by the collector and the page ----------
   one array per transfer: chain, tx, rest of id, time (s), from, to, symbol, group, amount, usd, extras */
const CH_CODE = { eth: "e", arb: "a", base: "b", hevm: "y", core: "c" }, CH_BY = Object.fromEntries(Object.entries(CH_CODE).map(([k, v]) => [v, k]));
const TOKMAP = new Map(Object.entries(TOKENS).flatMap(([c, l]) => l.map(t => [c + ":" + t[1], t[0]])));
const EXTRA = ["cctp", "mint", "hl", "dir", "note"];
function encodeLegs(legs) {
  return { v: 2, legs: legs.map(l => { const x = {}; for (const k of EXTRA) if (l[k] != null) x[k] = l[k];
    const rest = l.id.slice(l.chain.length + 1 + l.tx.length + 1);
    return [CH_CODE[l.chain], l.tx, rest, Math.round(l.ts / 1000), l.from, l.to, l.sym, l.grp, +(+l.amt).toPrecision(8), Math.round(l.usd), Object.keys(x).length ? x : 0]; }) };
}
function decodeLegs(j) {
  if (!j || !Array.isArray(j.legs)) return [];
  if (j.v !== 2) return j.legs;
  return j.legs.map(([c, tx, rest, ts, from, to, sym, grp, amt, usd, x]) => { const chain = CH_BY[c];
    const tok = chain === "core" ? sym : rest === "n" ? "native" : TOKMAP.get(chain + ":" + sym) || sym;
    return Object.assign({ id: chain + ":" + tx + ":" + rest, chain, tx, ts: ts * 1000, from, to, sym, grp, amt, usd, tok }, x || {}); });
}

/* ---------- HyperCore for watched addresses ---------- */
const coreSeen = {};
async function corePass() {
      for (const [a, w] of WATCH) {
        try {
          const start = coreSeen[a] || Date.now() - LOCAL_MS;
          const r = await fetch(HL_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "userNonFundingLedgerUpdates", user: a, startTime: start }) });
          if (!r.ok) continue; const rows = await r.json(); let added = 0;
          for (const u of rows) {
            coreSeen[a] = Math.max(coreSeen[a] || 0, u.time + 1);
            const d = u.delta || {}, t = d.type; let leg = null;
            const tok = d.token || "USDC", px = CORE_PX[tok] || tok;
            const usd = +d.usdcValue || (+d.usdc ? Math.abs(+d.usdc) : 0) || (+d.amount || 0) * price(px);
            const amt = d.amount != null ? +d.amount : Math.abs(+d.usdc || 0);
            const base = { chain: "core", tx: u.hash, ts: u.time, sym: tok, grp: CORE_GRP[tok] || "oth", amt, usd, tok };
            if (t === "deposit") leg = { ...base, from: "arbitrum", to: a, hl: true, dir: "in" };
            else if (t === "withdraw") leg = { ...base, from: a, to: "arbitrum", hl: true, dir: "out" };
            else if (t === "send" || t === "spotTransfer" || t === "internalTransfer") { const f = (d.user || a).toLowerCase(), to = (d.destination || "").toLowerCase(); if (to.startsWith("0x2") && isHlSys(to)) leg = { ...base, from: f, to, hl: true, dir: "out", note: "в HyperEVM" }; else leg = { ...base, from: f, to }; }
            else if (t === "vaultDeposit" || t === "vaultWithdraw") leg = { ...base, from: t === "vaultDeposit" ? a : (d.vault || "").toLowerCase(), to: t === "vaultDeposit" ? (d.vault || "").toLowerCase() : a };
            if (!leg || !(leg.usd >= WATCH_MIN)) continue;
            leg.id = "core:" + u.hash + ":" + a.slice(2, 8) + ":" + t;
            if (LEGS.has(leg.id)) continue; classify(leg); LEGS.set(leg.id, leg); added++;
          }
          if (added) schedule();
        } catch (e) {}
        await sleep(400);
      }
}
async function coreLoop() { for (;;) { if (!paused && WATCH.size) await corePass(); await sleep(60000); } }


/* ======================= collector (Node 20+, GitHub Actions) ======================= */
const OUT = process.env.OUT_DIR || "site/data";
const PREV = process.env.PREV_DIR || "prev";
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return d; } };
/* one pass instead of a live loop: catch up up to 3 hours per chain; a longer gap restarts from one hour back */
CHAINS.eth.back = 300; CHAINS.arb.back = 14400; CHAINS.base.back = 1800; CHAINS.hevm.back = 3600;
CHAINS.eth.native.back = CHAINS.eth.span; CHAINS.eth.native.batch = 4; CHAINS.eth.native.par = 5;
CHAINS.hevm.span = 100; CHAINS.hevm.native.batch = 5; CHAINS.hevm.native.par = 2;   // HyperEVM's public node refuses large batch responses
/* contract checks are remembered between runs */
for (const [k, v] of Object.entries(readJson(PREV + "/code.json", {}))) CODE.set(k, v);
/* keep only what the page shows by default: DeFi and moves inside one exchange are noise and would crowd out the week of history */
const NOISE_KINDS = new Set(["defi", "cex_int"]);
/* two tiers: from $1M everything worth keeping stays 7 days; $100k–1M only exchange flows, Hyperliquid and exploits, for 48 hours */
const watched = l => WATCH.has(l.from) || WATCH.has(l.to);
const SMALL_KINDS = new Set(["cex_in", "cex_out", "cex_cex", "hl", "exploit"]);
const worth = l => watched(l) || (!NOISE_KINDS.has(l.kind) && (l.usd >= 1e6 || (SMALL_KINDS.has(l.kind) && l.ts >= Date.now() - LOCAL_MS)));
const t0 = Date.now();
const prevRaw = readJson(PREV + "/legs.json", { legs: [] }), state = readJson(PREV + "/state.json", {});
const prev = { legs: decodeLegs(prevRaw) };
const cut = Date.now() - KEEP_MS;
for (const l of prev.legs || []) if (l.ts >= cut) LEGS.set(l.id, l);   // classified after the watch list is loaded
Object.assign(CURSOR, state.cursor || {}); Object.assign(coreSeen, state.core || {});
const watchTxt = fs.existsSync("watch.txt") ? fs.readFileSync("watch.txt", "utf8") : DEFAULT_WATCH;
WATCH = parseLines(watchTxt, false);
for (const l of LEGS.values()) classify(l);
await loadPrices();
if (!MIDS.ETH) { console.error("no prices from Hyperliquid, skipping this run"); process.exit(1); }
const errors = {}, before = LEGS.size;
/* time budget: stop reading new chunks after 8 minutes; whatever was read is saved and the next run continues from there */
globalThis.STOP_AT = t0 + 8 * 60e3;
const prog = {};
globalThis.ON_CHUNK = (c, from, to, head, added) => { const p = prog[c] = prog[c] || { n: 0, legs: 0 }; p.n++; p.legs += added; p.left = head - to;
  if (p.n % 10 === 0) console.log(`${c}: ${p.n} chunks, ${p.legs} transfers, ${p.left} blocks left, ${Math.round((Date.now() - t0) / 1000)}s`); };
await Promise.all(Object.keys(CHAINS).map(async c => {
  let ok = false;
  while (!ok && Date.now() < globalThis.STOP_AT) { try { await scanChain(c); ok = true; } catch (e) { errors[c] = String(e.message || e); console.log(c, "error:", errors[c]); await sleep(3000); } }
  if (ok) delete errors[c];
  console.log(`${c} done: ${JSON.stringify(prog[c] || {})} in ${Math.round((Date.now() - t0) / 1000)}s`);
}));
try { await corePass(); } catch (e) { errors.core = String(e.message || e); }
/* contract check for addresses left unchecked (legs read before a check finished), then the final classification */
for (const c of Object.keys(CHAINS)) { if (Date.now() > globalThis.STOP_AT + 60e3) break; try { await checkCode(c, [...LEGS.values()].filter(l => l.chain === c && l.ts >= cut)); } catch (e) {} }
for (const l of LEGS.values()) classify(l);
const kinds = {}; for (const l of LEGS.values()) kinds[l.kind] = (kinds[l.kind] || 0) + 1;
console.log("kinds before filtering", JSON.stringify(kinds));
const legs = [...LEGS.values()].filter(l => l.ts >= cut && worth(l)).sort((a, b) => b.ts - a.ts).slice(0, MAX_LEGS);
fs.mkdirSync(OUT, { recursive: true });
const meta = { updated: Date.now(), cursor: CURSOR, errors, watch: watchTxt };
fs.writeFileSync(OUT + "/legs.json", JSON.stringify({ ...meta, ...encodeLegs(legs) }));
fs.writeFileSync(OUT + "/recent.json", JSON.stringify({ ...meta, ...encodeLegs(legs.filter(l => l.ts >= Date.now() - 2 * 3600e3)) }));
let code = [...CODE]; if (code.length > 200000) code = code.slice(-150000);
fs.writeFileSync(OUT + "/code.json", JSON.stringify(Object.fromEntries(code)));
fs.writeFileSync(OUT + "/state.json", JSON.stringify({ cursor: CURSOR, core: coreSeen, updated: Date.now() }));
console.log(`legs: ${before} -> ${legs.length} (+${LEGS.size - before}), errors: ${JSON.stringify(errors)}, ${Math.round((Date.now() - t0) / 1000)}s`);
console.log("cursors", JSON.stringify(CURSOR));
