import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { ProductDetailPanel } from "../../../components/product-detail/product-detail";

// Public, shareable URL for the Knit Toque with Cuff (CAR-43). Renders inside the
// shared (shop) shell exactly like /<sku>, but hardcoded to the toque and with NO
// lineup guard — so it's reachable without logging in. The root layout suppresses
// its login overlay for this path (see `isPublicRoute` in layout.tsx).
export default component$(() => {
  return <ProductDetailPanel sku="CAR-43" single priceOverride={13.25} />;
});

export const head: DocumentHead = {
  title: "Knit Toque with Cuff — Carmichael Apparel",
  meta: [
    { name: "description", content: "Carmichael Knit Toque with Cuff — black acrylic knit toque with cuff." },
    { name: "robots", content: "index,follow" },
  ],
};
