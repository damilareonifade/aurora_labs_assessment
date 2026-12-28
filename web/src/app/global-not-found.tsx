import type { Metadata } from "next";

import SiteDocument from "@/components/site/SiteDocument";
import JsonLd from "@/components/site/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import ChatIcon from "@/components/site/ChatIcon";

export const metadata: Metadata = {
  "title": "Page not found | Aurora Hills",
  "description": "This page has moved. See every Aurora Hills development in Ikeja GRA, or chat with us.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/404"
  },
  "robots": "noindex",
  "openGraph": {
    "title": "Page not found | Aurora Hills",
    "description": "This page has moved. See every Aurora Hills development in Ikeja GRA, or chat with us.",
    "url": "https://www.aurorahills.co/404",
    "siteName": "Aurora Hills",
    "locale": "en_NG",
    "type": "website",
    "images": [
      {
        "url": "https://www.aurorahills.co/assets/hero-belle-approach.jpg",
        "width": 1800,
        "height": 1200,
        "alt": "Aurora Belle Court, Ikeja GRA"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@Aurorahillshome",
    "title": "Page not found | Aurora Hills",
    "description": "This page has moved. See every Aurora Hills development in Ikeja GRA, or chat with us.",
    "images": [
      "https://www.aurorahills.co/assets/hero-belle-approach.jpg"
    ]
  },
  "other": {
    "geo.region": "NG-LA",
    "geo.placename": "Ikeja GRA, Lagos"
  }
};

export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <SiteShell>
        {" "}
        <section className="sect">
          {" "}
          <div className="wrap" style={{ maxWidth: "820px" }}>
            {" "}
            <h1 className="display" style={{ marginBottom: "18px" }}>
              This page has moved
            </h1>
            {" "}
            <p className="lede" style={{ marginBottom: "28px" }}>
              The address may be out of date. Every Aurora development is one tap away, or message us and we will point you to the right home.
            </p>
            {" "}
            <div className="acts">
              <a className="btn" href="/developments">
                See the developments
              </a>
              <a className="link wa-inline" href="#chat" data-chat={"Hello Aurora Hills, I'd like to hear about your developments."} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <ChatIcon />
                Chat with us
              </a>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </SiteShell>
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}}]}"} />
    </SiteDocument>
  );
}
