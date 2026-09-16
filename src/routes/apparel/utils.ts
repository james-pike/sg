// Utility functions that won't be overwritten by auto-generation

// SKUs kept in the database (so orders/pricing still resolve) but hidden from
// the storefront lineup — catalog cards, nav drawer and product detail page.
// SG-23 = Vice Pro Plus Golf Balls, pulled from the lineup for now.
export const HIDDEN_SKUS = new Set(["SG-23"]);
export const isHiddenSku = (sku: string) => HIDDEN_SKUS.has(sku);

const BLACK_HEXES = new Set(["#1a1a18", "#000000", "#000", "#111111", "#0a0a0a"]);

// Black is always first and white (#ffffff) always last; every other swatch
// keeps its existing (DB) order — so e.g. navy stays ahead of red. Array.sort
// is stable in modern engines, so equal-rank colours are not reshuffled.
export function sortColorsWhiteLast(colors: readonly string[]): string[] {
  const rank = (h: string) => {
    const hex = h.toLowerCase();
    if (BLACK_HEXES.has(hex)) return -1; // black first
    if (hex === "#ffffff" || hex === "#fff") return 1; // white last
    return 0;
  };
  return [...colors].sort((a, b) => rank(a) - rank(b));
}

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "6XL", "7XL"];
const TALL_ORDER = ["ST", "MT", "LT", "XLT", "2XLT", "3XLT", "4XLT", "5XLT"];
const SHORT_ORDER = ["SS", "MS", "LS", "XLS", "2XLS", "3XLS", "4XLS", "5XLS"];

export function expandSizes(sizes: string): string[] {
  if (sizes === "One Size") return ["One Size"];
  const order = SIZE_ORDER;
  const tallOrder = TALL_ORDER;
  const expandRange = (range: string): string[] => {
    const m = range.trim().match(/^(\w+)\s*-\s*(\w+)$/);
    if (!m) return [range.trim()];
    const inReg = order.indexOf(m[1]) !== -1 && order.indexOf(m[2]) !== -1;
    const inTall = tallOrder.indexOf(m[1]) !== -1 && tallOrder.indexOf(m[2]) !== -1;
    const inShort = SHORT_ORDER.indexOf(m[1]) !== -1 && SHORT_ORDER.indexOf(m[2]) !== -1;
    const arr = inReg ? order : inTall ? tallOrder : inShort ? SHORT_ORDER : null;
    if (!arr) return [range.trim()];
    return arr.slice(arr.indexOf(m[1]), arr.indexOf(m[2]) + 1);
  };
  return sizes.split("/").flatMap(expandRange);
}

// Card-facing counterpart to expandSizes: instead of every individual size, the
// shortest honest SUMMARY, split into one entry per fit.
//
// A product carrying both fits stores them in one string — either as two ranges
// ("S - 4XL / LT - 4XLT") or as an explicit list that mixes them
// ("S / M / L / XL / 2XL / 3XL / 2XLT / LT"). Rendered verbatim on a card that
// second form is a run-on that wraps to three lines and buries the fact that
// tall is even offered. Grouped, it's two legible lines:
//
//   S - 3XL
//   LT / 2XLT
//
// Contiguous runs collapse to a range and gaps stay visible, so a set that skips
// a size ("XS / S / M / L / XL / 2XL / 4XL / 5XL") reads "XS - 2XL / 4XL - 5XL"
// rather than claiming a 3XL that isn't stocked.
//
// Anything not built purely from the two known scales — "One Size",
// "28 - 46 waist", "Ladies XS - 3XL", "UK 5 - 13" — is passed straight through
// as a single entry.
export function sizeGroups(sizes: string): string[] {
  const reg: number[] = [];
  const short: number[] = [];
  const tall: number[] = [];

  for (const raw of sizes.split("/")) {
    const part = raw.trim();
    if (!part) continue;
    const range = part.match(/^(\w+)\s*-\s*(\w+)$/);
    const [from, to] = range ? [range[1], range[2]] : [part, part];
    const scale = SIZE_ORDER.indexOf(from) !== -1 && SIZE_ORDER.indexOf(to) !== -1
      ? { order: SIZE_ORDER, into: reg }
      : SHORT_ORDER.indexOf(from) !== -1 && SHORT_ORDER.indexOf(to) !== -1
        ? { order: SHORT_ORDER, into: short }
      : TALL_ORDER.indexOf(from) !== -1 && TALL_ORDER.indexOf(to) !== -1
        ? { order: TALL_ORDER, into: tall }
        : null;
    // One unrecognised token and the whole string is something this doesn't
    // model — hand it back untouched rather than half-parsing it.
    if (!scale) return [sizes];
    const start = scale.order.indexOf(from);
    const end = scale.order.indexOf(to);
    for (let i = start; i <= end; i++) scale.into.push(i);
  }

  const condense = (idxs: number[], order: string[]): string => {
    const sorted = [...new Set(idxs)].sort((a, b) => a - b);
    const runs: number[][] = [];
    for (const i of sorted) {
      const run = runs[runs.length - 1];
      if (run && i === run[run.length - 1] + 1) run.push(i);
      else runs.push([i]);
    }
    return runs
      .map((r) => (r.length === 1 ? order[r[0]] : `${order[r[0]]} - ${order[r[r.length - 1]]}`))
      .join(" / ");
  };

  const groups: string[] = [];
  if (reg.length) groups.push(condense(reg, SIZE_ORDER));
  if (short.length) groups.push(condense(short, SHORT_ORDER));
  if (tall.length) groups.push(condense(tall, TALL_ORDER));
  return groups.length ? groups : [sizes];
}

// Per-SKU variant options (Short / Regular / Tall) — the single source of truth
// shared by the PDP size picker and the product card. Each entry maps a variant
// label to the sizes available for that variant.
export const VARIANT_SIZES_BY_SKU: Record<string, Record<string, string[]>> = {
  "SG-1": { "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL"], "Tall": ["L", "XL", "2XL", "3XL"] },
  "MN-3": { "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL"], "Tall": ["L", "XL", "2XL", "3XL", "4XL"] },
  "CAR-11": { "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL"], "Tall": ["S", "M", "L", "XL", "2XL", "3XL", "4XL"] },
  "CAR-17": { "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL"], "Tall": ["S", "M", "L", "XL", "2XL", "3XL", "4XL"] },
  "MN-8": { "Short": ["M", "L", "XL", "2XL", "3XL", "4XL"], "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"], "Tall": ["M", "L", "XL", "2XL", "3XL", "4XL"] },
  "SG-20": { "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"], "Tall": ["M", "L", "XL", "2XL", "3XL", "4XL"] },
  "SG-24": { "Regular": ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"], "Tall": ["M", "L", "XL", "2XL", "3XL", "4XL"] },
};

// Fit ranges shown on the product card: the base size range plus any extra
// variant fits (Short/Tall) the SKU carries, de-duped against ranges the base
// size string already lists. Suffix S = short cut, T = tall cut.
export function cardSizeGroups(sku: string, sizes: string): string[] {
  const groups = sizeGroups(sizes);
  const v = VARIANT_SIZES_BY_SKU[sku];
  if (!v) return groups;
  const seen = new Set(groups);
  const add = (arr: string[] | undefined, suffix: string) => {
    if (!arr?.length) return;
    const s = arr.map((x) => x + suffix);
    const r = s.length > 1 ? `${s[0]} - ${s[s.length - 1]}` : s[0];
    if (!seen.has(r)) { seen.add(r); groups.push(r); }
  };
  add(v.Short, "S");
  add(v.Tall, "T");
  return groups;
}
