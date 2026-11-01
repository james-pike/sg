import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { useAuthCheck } from "../layout";
import { portalBrand } from "../../portals";

// The catalog IS the home route. The ProductCatalog shell is rendered by the
// group layout; this entry just provides the route + document head. The catalog
// grid shows because the layout's <Slot/> (this component) is empty.
export default component$(() => {
  return <></>;
});

// Until a portal is logged into, the login window is the neutral group site —
// "Synergy Group Apparel"; once signed in, the portal's own brand.
export const head: DocumentHead = ({ resolveValue }) => {
  const auth = resolveValue(useAuthCheck);
  const brand = auth.loggedIn ? portalBrand(auth.loginType) : "Synergy Group Apparel";
  return {
    title: brand,
    meta: [
      { name: "description", content: `Premium Branded ${brand}` },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:title", content: brand },
      { property: "og:description", content: `Premium Branded ${brand}` },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://synergygroupapparel.ca/" },
      { property: "og:image", content: "https://synergygroupapparel.ca/favicon-512.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: brand },
      { name: "twitter:description", content: `Premium Branded ${brand}` },
      { name: "twitter:image", content: "https://synergygroupapparel.ca/favicon-512.png" },
    ],
  };
};
