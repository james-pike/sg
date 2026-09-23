// Per-portal product image overrides.
//
// All 4 portals share the same SKUs, names and prices — but each portal can show
// its OWN image(s) for any SKU. Fill in overrides here, keyed by portal id then
// SKU. Anything not listed falls back to the default image from products.ts, so
// this map can start empty and be filled portal-by-portal / sku-by-sku later.
//
//   PORTAL_SKU_IMAGES = {
//     portal2: {
//       "MN-7": { img: "/portals/portal2/sku/winter.png",
//                 imgs: ["/portals/portal2/sku/winter.png", "/portals/portal2/sku/winter-back.png"] },
//     },
//   }
//
// `img` overrides the card / primary image; `imgs` overrides the gallery. You
// can set either or both.

export interface PortalImageOverride {
  img?: string;
  imgs?: string[];
}

export const PORTAL_SKU_IMAGES: Record<string, Record<string, PortalImageOverride>> = {
  // portal1 = Airtech, portal2 = Corflow, portal3 = Wired, portal4 = Powered.
  portal1: {
    "SG-1": { img: "/portals/g2000-as.jpg", imgs: ["/portals/g2000-as.jpg", "/portals/g2000-navy-as.png", "/portals/g2000-sportgrey-as.png", "/portals/g2000-red-as.png"] },
    "SG-2": { img: "/portals/g2300-sportgrey-as.png", imgs: ["/portals/g2300-as.jpg", "/portals/g2300-navy-as.png", "/portals/g2300-sportgrey-as.png"] },
    "SG-3": { img: "/portals/g2400-navy-as.png", imgs: ["/portals/g2400-as.jpg", "/portals/g2400-navy-as.png", "/portals/g2400-red-as.png", "/portals/g2400-sportgrey-as.png"] },
    "SG-4": { img: "/portals/1370399-as.png", imgs: ["/portals/1370399-as.png", "/portals/1370399-navy-as.png", "/portals/1370399-red-as.png", "/portals/1370399-sportgrey-as.png"] },
    "SG-5": { img: "/portals/106674-as.png", imgs: ["/portals/106674-as.png"] },
    "SG-6": { img: "/portals/j7603-as.jpg", imgs: ["/portals/j7603-as.jpg"] },
    "SG-7": { img: "/portals/88194-white-as.png", imgs: ["/portals/88194-as.png", "/portals/88194-charcoal-as.png", "/portals/88194-navy-as.png", "/portals/88194-white-as.png"] },
    "SG-8": { img: "/portals/L00550-red-as.png", imgs: ["/portals/L00550-as.jpg", "/portals/L00550-sportgrey-as.png", "/portals/L00550-navy-as.png", "/portals/L00550-red-as.png"] },
    "SG-9": { img: "/portals/M748-as.png", imgs: ["/portals/M748-as.png", "/portals/M748-charcoal-as.png", "/portals/M748-navy-as.png", "/portals/M748-red-as.png"] },
    "SG-10": { img: "/portals/L00545-sportgrey-as.png", imgs: ["/portals/L00545-as.jpg", "/portals/L00545-sportgrey-as.png", "/portals/L00545-navy-as.png", "/portals/L00545-red-as.png"] },
    "SG-11": { img: "/portals/L00555-as.jpg", imgs: ["/portals/L00555-as.jpg", "/portals/L00555-charcoal-as.png", "/portals/L00555-navy-as.png", "/portals/L00555-red-as.png"] },
    "SG-12": { img: "/portals/L01150-as.webp", imgs: ["/portals/L01150-as.webp"] },
    "SG-13": { img: "/portals/L01110-as.jpg", imgs: ["/portals/L01110-as.jpg"] },
    "SG-14": { img: "/portals/i8502-as.webp", imgs: ["/portals/i8502-as.webp", "/portals/i8502-graphite-as.png", "/portals/i8502-navy-as.png"] },
    "SG-15": { img: "/portals/6110NU-charcoal-as.png", imgs: ["/portals/6110NU-as.png", "/portals/6110NU-charcoal-as.png", "/portals/6110NU-navy-as.png"] },
    "SG-16": { img: "/portals/M585-navy-as.png", imgs: ["/portals/M585-as.png", "/portals/M585-charcoal-as.png", "/portals/M585-navy-as.png"] },
    "SG-17": { img: "/portals/M585L-as.png", imgs: ["/portals/M585L-as.png", "/portals/M585L-charcoal-as.png", "/portals/M585L-navy-as.png"] },
    "SG-18": { img: "/portals/56795-as.jpg", imgs: ["/portals/56795-as.jpg", "/portals/56795-sportgrey-as.png", "/portals/56795-navy-as.png"] },
    "SG-19": { img: "/portals/g8800-white-as.png", imgs: ["/portals/g8800-as.jpg", "/portals/g8800-sportgrey-as.png", "/portals/g8800-navy-as.png", "/portals/g8800-red-as.png", "/portals/g8800-white-as.png"] },
    "SG-20": { img: "/portals/104277-as.webp", imgs: ["/portals/104277-as.webp"] },
    "SG-21": { img: "/portals/88193-as.png", imgs: ["/portals/88193-as.png", "/portals/88193-charcoal-as.png", "/portals/88193-navy-as.png", "/portals/88193-white-as.png"] },
    "SG-22": { img: "/portals/16398-sportgrey-as.png", imgs: ["/portals/16398-as.png", "/portals/16398-sportgrey-as.png", "/portals/16398-navy-as.png", "/portals/16398-red-as.png", "/portals/16398-white-as.png"] },
    "SG-23": { img: "/portals/viceball-as.jpg", imgs: ["/portals/viceball-as.jpg"] },
    "SG-24": { img: "/portals/106673-as.webp", imgs: ["/portals/106673-as.webp"] },
    "SG-25": { img: "/portals/K121-carbonheather-as.png", imgs: ["/portals/K121-as.png", "/portals/K121-carbonheather-as.png", "/portals/K121-navy-as.png"] },
  },
  portal2: {
    "SG-1": { img: "/portals/g2000-cf.jpg", imgs: ["/portals/g2000-cf.jpg", "/portals/g2000-navy-cf.png", "/portals/g2000-sportgrey-cf.png", "/portals/g2000-red-cf.png"] },
    "SG-2": { img: "/portals/g2300-sportgrey-cf.png", imgs: ["/portals/g2300-cf.jpg", "/portals/g2300-navy-cf.png", "/portals/g2300-sportgrey-cf.png"] },
    "SG-3": { img: "/portals/g2400-navy-cf.png", imgs: ["/portals/g2400-cf.jpg", "/portals/g2400-navy-cf.png", "/portals/g2400-red-cf.png", "/portals/g2400-sportgrey-cf.png"] },
    "SG-4": { img: "/portals/1370399-cf.png", imgs: ["/portals/1370399-cf.png", "/portals/1370399-navy-cf.png", "/portals/1370399-red-cf.png", "/portals/1370399-sportgrey-cf.png"] },
    "SG-5": { img: "/portals/106674-cf.png", imgs: ["/portals/106674-cf.png"] },
    "SG-7": { img: "/portals/88194-white-cf.png", imgs: ["/portals/88194-cf.png", "/portals/88194-charcoal-cf.png", "/portals/88194-navy-cf.png", "/portals/88194-white-cf.png"] },
    "SG-12": { img: "/portals/L01150-cf.webp", imgs: ["/portals/L01150-cf.webp"] },
    "SG-13": { img: "/portals/L01110-cf.jpg", imgs: ["/portals/L01110-cf.jpg"] },
    "SG-8": { img: "/portals/l00550-red-cf.png", imgs: ["/portals/l00550-cf.png", "/portals/l00550-sportgrey-cf.png", "/portals/l00550-navy-cf.png", "/portals/l00550-red-cf.png"] },
    "SG-9": { img: "/portals/M748-cf.png", imgs: ["/portals/M748-cf.png", "/portals/M748-charcoal-cf.png", "/portals/M748-navy-cf.png", "/portals/M748-red-cf.png"] },
    "SG-10": { img: "/portals/L00545-sportgrey-cf.png", imgs: ["/portals/L00545-cf.webp", "/portals/L00545-sportgrey-cf.png", "/portals/L00545-navy-cf.png", "/portals/L00545-red-cf.png"] },
    "SG-11": { img: "/portals/L00555-cf.jpg", imgs: ["/portals/L00555-cf.jpg", "/portals/L00555-charcoal-cf.png", "/portals/L00555-navy-cf.png", "/portals/L00555-red-cf.png"] },
    "SG-6": { img: "/portals/J7603-cf.jpg", imgs: ["/portals/J7603-cf.jpg"] },
    "SG-14": { img: "/portals/i8502-cf.webp", imgs: ["/portals/i8502-cf.webp", "/portals/i8502-graphite-cf.png", "/portals/i8502-navy-cf.png"] },
    "SG-15": { img: "/portals/6110NU-charcoal-cf.png", imgs: ["/portals/6110NU-cf.png", "/portals/6110NU-charcoal-cf.png", "/portals/6110NU-navy-cf.png"] },
    "SG-16": { img: "/portals/M585-navy-cf.png", imgs: ["/portals/M585-cf.png", "/portals/M585-charcoal-cf.png", "/portals/M585-navy-cf.png"] },
    "SG-17": { img: "/portals/M585L-cf.png", imgs: ["/portals/M585L-cf.png", "/portals/M585L-charcoal-cf.png", "/portals/M585L-navy-cf.png"] },
    "SG-18": { img: "/portals/56795-cf.jpg", imgs: ["/portals/56795-cf.jpg", "/portals/56795-sportgrey-cf.png", "/portals/56795-navy-cf.png"] },
    "SG-19": { img: "/portals/g8800-white-cf.png", imgs: ["/portals/g8800-cf.jpg", "/portals/g8800-sportgrey-cf.png", "/portals/g8800-navy-cf.png", "/portals/g8800-red-cf.png", "/portals/g8800-white-cf.png"] },
    "SG-20": { img: "/portals/104277-cf.webp", imgs: ["/portals/104277-cf.webp"] },
    "SG-21": { img: "/portals/88193-cf.png", imgs: ["/portals/88193-cf.png", "/portals/88193-charcoal-cf.png", "/portals/88193-navy-cf.png", "/portals/88193-white-cf.png"] },
    "SG-22": { img: "/portals/16398-sportgrey-cf.png", imgs: ["/portals/16398-cf.png", "/portals/16398-sportgrey-cf.png", "/portals/16398-navy-cf.png", "/portals/16398-red-cf.png", "/portals/16398-white-cf.png"] },
    "SG-24": { img: "/portals/106673-cf.webp", imgs: ["/portals/106673-cf.webp"] },
    "SG-25": { img: "/portals/K121-carbonheather-cf.png", imgs: ["/portals/K121-cf.png", "/portals/K121-carbonheather-cf.png", "/portals/K121-navy-cf.png"] },
  },
  portal3: {
    "SG-1": { img: "/portals/g2000-ws.jpg", imgs: ["/portals/g2000-ws.jpg", "/portals/g2000-navy-ws.png", "/portals/g2000-sportgrey-ws.png", "/portals/g2000-red-ws.png"] },
    "SG-2": { img: "/portals/g2300-sportgrey-ws.png", imgs: ["/portals/2300-ws.jpg", "/portals/g2300-navy-ws.png", "/portals/g2300-sportgrey-ws.png"] },
    "SG-3": { img: "/portals/g2400-navy-ws.png", imgs: ["/portals/g2400-ws.jpg", "/portals/g2400-navy-ws.png", "/portals/g2400-red-ws.png", "/portals/g2400-sportgrey-ws.png"] },
    "SG-4": { img: "/portals/1370399-ws.png", imgs: ["/portals/1370399-ws.png", "/portals/1370399-navy-ws.png", "/portals/1370399-red-ws.png", "/portals/1370399-sportgrey-ws.png"] },
    "SG-5": { img: "/portals/106674-ws.jpg", imgs: ["/portals/106674-ws.jpg"] },
    "SG-6": { img: "/portals/j7603-ws.jpg", imgs: ["/portals/j7603-ws.jpg"] },
    "SG-7": { img: "/portals/88194-white-ws.png", imgs: ["/portals/88194-ws.png", "/portals/88194-charcoal-ws.png", "/portals/88194-navy-ws.png", "/portals/88194-white-ws.png"] },
    "SG-8": { img: "/portals/L00550-red-ws.png", imgs: ["/portals/L00550-ws.jpg", "/portals/L00550-sportgrey-ws.png", "/portals/L00550-navy-ws.png", "/portals/L00550-red-ws.png"] },
    "SG-9": { img: "/portals/M748-ws.png", imgs: ["/portals/M748-ws.png", "/portals/M748-charcoal-ws.png", "/portals/M748-navy-ws.png", "/portals/M748-red-ws.png"] },
    "SG-10": { img: "/portals/L00545-sportgrey-ws.png", imgs: ["/portals/L00545-ws.jpg", "/portals/L00545-sportgrey-ws.png", "/portals/L00545-navy-ws.png", "/portals/L00545-red-ws.png"] },
    "SG-11": { img: "/portals/L00555-ws.jpg", imgs: ["/portals/L00555-ws.jpg", "/portals/L00555-charcoal-ws.png", "/portals/L00555-navy-ws.png", "/portals/L00555-red-ws.png"] },
    "SG-12": { img: "/portals/L01150-ws.webp", imgs: ["/portals/L01150-ws.webp"] },
    "SG-13": { img: "/portals/L01110-ws.jpg", imgs: ["/portals/L01110-ws.jpg"] },
    "SG-14": { img: "/portals/i8502-ws.webp", imgs: ["/portals/i8502-ws.webp", "/portals/i8502-graphite-ws.png", "/portals/i8502-navy-ws.png"] },
    "SG-15": { img: "/portals/6110NU-charcoal-ws.png", imgs: ["/portals/6110NU-ws.png", "/portals/6110NU-charcoal-ws.png", "/portals/6110NU-navy-ws.png"] },
    "SG-16": { img: "/portals/M585-navy-ws.png", imgs: ["/portals/M585-ws.png", "/portals/M585-charcoal-ws.png", "/portals/M585-navy-ws.png"] },
    "SG-17": { img: "/portals/M585L-ws.png", imgs: ["/portals/M585L-ws.png", "/portals/M585L-charcoal-ws.png", "/portals/M585L-navy-ws.png"] },
    "SG-18": { img: "/portals/56795-ws.jpg", imgs: ["/portals/56795-ws.jpg", "/portals/56795-sportgrey-ws.png", "/portals/56795-navy-ws.png"] },
    "SG-19": { img: "/portals/g8800-white-ws.png", imgs: ["/portals/g8800-ws.jpg", "/portals/g8800-sportgrey-ws.png", "/portals/g8800-navy-ws.png", "/portals/g8800-red-ws.png", "/portals/g8800-white-ws.png"] },
    "SG-20": { img: "/portals/104277-ws.webp", imgs: ["/portals/104277-ws.webp"] },
    "SG-21": { img: "/portals/88193-ws.png", imgs: ["/portals/88193-ws.png", "/portals/88193-charcoal-ws.png", "/portals/88193-navy-ws.png", "/portals/88193-white-ws.png"] },
    "SG-22": { img: "/portals/16398-sportgrey-ws.png", imgs: ["/portals/16398-ws.png", "/portals/16398-sportgrey-ws.png", "/portals/16398-navy-ws.png", "/portals/16398-red-ws.png", "/portals/16398-white-ws.png"] },
    "SG-23": { img: "/portals/viceball-ws.jpg", imgs: ["/portals/viceball-ws.jpg"] },
    "SG-24": { img: "/portals/106673-ws.webp", imgs: ["/portals/106673-ws.webp"] },
    "SG-25": { img: "/portals/K121-carbonheather-ws.png", imgs: ["/portals/K121-ws.png", "/portals/K121-carbonheather-ws.png", "/portals/K121-navy-ws.png"] },
  },
  portal4: {
    "SG-1": { img: "/portals/g2000-ps.jpg", imgs: ["/portals/g2000-ps.jpg", "/portals/g2000-navy-ps.png", "/portals/g2000-sportgrey-ps.png", "/portals/g2000-red-ps.png"] },
    "SG-2": { img: "/portals/g2300-sportgrey-ps.png", imgs: ["/portals/g2300-ps.jpg", "/portals/g2300-navy-ps.png", "/portals/g2300-sportgrey-ps.png"] },
    "SG-3": { img: "/portals/g2400-navy-ps.png", imgs: ["/portals/g2400-ps.jpg", "/portals/g2400-navy-ps.png", "/portals/g2400-red-ps.png", "/portals/g2400-sportgrey-ps.png"] },
    "SG-4": { img: "/portals/1370399-ps.png", imgs: ["/portals/1370399-ps.png", "/portals/1370399-navy-ps.png", "/portals/1370399-red-ps.png", "/portals/1370399-sportgrey-ps.png"] },
    "SG-5": { img: "/portals/106674-ps.png", imgs: ["/portals/106674-ps.png"] },
    "SG-7": { img: "/portals/88194-white-ps.png", imgs: ["/portals/88194-ps.png", "/portals/88194-charcoal-ps.png", "/portals/88194-navy-ps.png", "/portals/88194-white-ps.png"] },
    "SG-12": { img: "/portals/L01150-ps.webp", imgs: ["/portals/L01150-ps.webp"] },
    "SG-13": { img: "/portals/L01110-ps.jpg", imgs: ["/portals/L01110-ps.jpg"] },
    "SG-8": { img: "/portals/l00550-red-ps.png", imgs: ["/portals/l00550-ps.png", "/portals/l00550-sportgrey-ps.png", "/portals/l00550-navy-ps.png", "/portals/l00550-red-ps.png"] },
    "SG-9": { img: "/portals/M748-ps.png", imgs: ["/portals/M748-ps.png", "/portals/M748-charcoal-ps.png", "/portals/M748-navy-ps.png", "/portals/M748-red-ps.png"] },
    "SG-10": { img: "/portals/L00545-sportgrey-ps.png", imgs: ["/portals/L00545-ps.webp", "/portals/L00545-sportgrey-ps.png", "/portals/L00545-navy-ps.png", "/portals/L00545-red-ps.png"] },
    "SG-11": { img: "/portals/L00555-ps.jpg", imgs: ["/portals/L00555-ps.jpg", "/portals/L00555-charcoal-ps.png", "/portals/L00555-navy-ps.png", "/portals/L00555-red-ps.png"] },
    "SG-6": { img: "/portals/J7603-ps.jpg", imgs: ["/portals/J7603-ps.jpg"] },
    "SG-14": { img: "/portals/i8502-ps.webp", imgs: ["/portals/i8502-ps.webp", "/portals/i8502-graphite-ps.png", "/portals/i8502-navy-ps.png"] },
    "SG-15": { img: "/portals/6110NU-charcoal-ps.png", imgs: ["/portals/6110NU-ps.png", "/portals/6110NU-charcoal-ps.png", "/portals/6110NU-navy-ps.png"] },
    "SG-16": { img: "/portals/M585-navy-ps.png", imgs: ["/portals/M585-ps.png", "/portals/M585-charcoal-ps.png", "/portals/M585-navy-ps.png"] },
    "SG-17": { img: "/portals/M585L-ps.png", imgs: ["/portals/M585L-ps.png", "/portals/M585L-charcoal-ps.png", "/portals/M585L-navy-ps.png"] },
    "SG-18": { img: "/portals/56795-ps.jpg", imgs: ["/portals/56795-ps.jpg", "/portals/56795-sportgrey-ps.png", "/portals/56795-navy-ps.png"] },
    "SG-19": { img: "/portals/g8800-white-ps.png", imgs: ["/portals/g8800-ps.jpg", "/portals/g8800-sportgrey-ps.png", "/portals/g8800-navy-ps.png", "/portals/g8800-red-ps.png", "/portals/g8800-white-ps.png"] },
    "SG-20": { img: "/portals/104277-ps.webp", imgs: ["/portals/104277-ps.webp"] },
    "SG-21": { img: "/portals/88193-ps.png", imgs: ["/portals/88193-ps.png", "/portals/88193-charcoal-ps.png", "/portals/88193-navy-ps.png", "/portals/88193-white-ps.png"] },
    "SG-22": { img: "/portals/16398-sportgrey-ps.png", imgs: ["/portals/16398-ps.png", "/portals/16398-sportgrey-ps.png", "/portals/16398-navy-ps.png", "/portals/16398-red-ps.png", "/portals/16398-white-ps.png"] },
    "SG-23": { img: "/portals/viceball-ps.jpg", imgs: ["/portals/viceball-ps.jpg"] },
    "SG-24": { img: "/portals/106673-ps.webp", imgs: ["/portals/106673-ps.webp"] },
    "SG-25": { img: "/portals/K121-carbonheather-ps.png", imgs: ["/portals/K121-ps.png", "/portals/K121-carbonheather-ps.png", "/portals/K121-navy-ps.png"] },
  },
};

import { allProducts, type Product } from "./routes/apparel/products";

/** Return a copy of `p` with its image(s) swapped for the given portal's
 *  overrides. Falls back to the product's default images when there's no
 *  override, so this is safe to call unconditionally. */
export function portalizeProduct(p: Product, portalId?: string | null): Product {
  const ov = portalId ? PORTAL_SKU_IMAGES[portalId]?.[p.sku] : undefined;
  if (!ov) return p;
  return { ...p, img: ov.img ?? p.img, imgs: ov.imgs ?? p.imgs };
}

/** The full catalog with every product's images resolved for `portalId`. */
export function portalProducts(portalId?: string | null): Product[] {
  return allProducts.map((p) => portalizeProduct(p, portalId));
}
