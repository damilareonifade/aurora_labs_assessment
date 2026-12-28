import type { Metadata } from "next";
import Script from "next/script";

import JsonLd from "@/components/site/JsonLd";
import JsonConfig from "@/components/site/JsonConfig";
import ChatIcon from "@/components/site/ChatIcon";
import "../../../styles/choose.css";

export const metadata: Metadata = {
  "title": "Choose your apartment | Aurora Zahra Court",
  "description": "Every home at Aurora Zahra Court, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/developments/zahra-court/choose"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Choose your apartment | Aurora Zahra Court",
    "description": "Every home at Aurora Zahra Court, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
    "url": "https://www.aurorahills.co/developments/zahra-court/choose",
    "siteName": "Aurora Hills",
    "locale": "en_NG",
    "type": "website",
    "images": [
      {
        "url": "https://www.aurorahills.co/assets/zahra-exterior.jpg",
        "alt": "Aurora Zahra Court, three-quarter view from the road, covered parking beneath the building"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@Aurorahillshome",
    "title": "Choose your apartment | Aurora Zahra Court",
    "description": "Every home at Aurora Zahra Court, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
    "images": [
      "https://www.aurorahills.co/assets/zahra-exterior.jpg"
    ]
  },
  "other": {
    "geo.region": "NG-LA",
    "geo.placename": "Ikeja GRA, Lagos"
  }
};

const config = {
  "data": {
    "_note": "Apartment selector for Aurora Zahra Court (4 Dec 2026). Traced from the architect's renders and the 1st–4th floor plan in Drive (ZAHRA COURT > 3D IMAGES > External, FLOOR PLANS). Numbering: floor then position. Facing the front from the road: 01 front-left, 02 front-right; 03 is behind 01, 04 behind 02. On the floor plan (front at the top) 01 is therefore top-right. Status and price come from the Zahra Court tab of the availability sheet; the values below are only the fallback.",
    "draft": false,
    "draftNote": "",
    "intro": "16 three-bedroom apartments on 4 floors, each with boys' quarters. Tap an apartment on the picture (switch to Rear for the back), or pick a floor.",
    "img": "/assets/zahra-court/",
    "plan": "typical-floor-plan",
    "planSize": [
      1000,
      814
    ],
    "planAlt": "Typical floor plan, floors 1 to 4. The front of the building is at the top: apartment 02 top left, 01 top right. Rear apartments 04 bottom left, 03 bottom right.",
    "views": [
      {
        "name": "Front",
        "img": "front-view",
        "w": 800,
        "h": 506,
        "alt": "Zahra Court from Oduduwa Crescent. Tap an apartment to open it.",
        "areas": {
          "101": "178,303 375,303 375,372 178,372",
          "102": "440,303 632,303 632,372 440,372",
          "201": "178,236 375,236 375,303 178,303",
          "202": "440,236 632,236 632,303 440,303",
          "301": "178,168 375,168 375,236 178,236",
          "302": "440,168 632,168 632,236 440,236",
          "401": "178,92 375,92 375,168 178,168",
          "402": "440,92 632,92 632,168 440,168"
        }
      },
      {
        "name": "Rear",
        "img": "rear-view",
        "w": 800,
        "h": 597,
        "alt": "Zahra Court from the back. Tap an apartment to open it.",
        "areas": {
          "103": "425,397 640,410 640,475 425,471",
          "104": "80,376 385,395 385,470 80,463",
          "203": "425,324 640,344 640,410 425,397",
          "204": "80,291 385,320 385,395 80,376",
          "303": "425,249 640,279 640,344 425,324",
          "304": "80,202 385,244 385,320 80,291",
          "403": "425,177 640,215 640,279 425,249",
          "404": "80,117 385,170 385,244 80,202"
        }
      }
    ],
    "floors": [
      4,
      3,
      2,
      1
    ],
    "positions": [
      {
        "pos": "01",
        "type": "A",
        "points": "915,65 555,65 555,230 585,230 585,285 529,285 529,402 915,402"
      },
      {
        "pos": "02",
        "type": "A",
        "points": "78,65 430,65 430,230 400,230 400,285 455,285 455,402 78,402"
      },
      {
        "pos": "03",
        "type": "B",
        "points": "915,402 529,402 529,540 585,540 585,595 545,595 545,725 915,725"
      },
      {
        "pos": "04",
        "type": "B",
        "points": "78,402 455,402 455,540 400,540 400,595 445,595 445,725 78,725"
      }
    ],
    "status": {
      "101": "available",
      "102": "available",
      "103": "available",
      "104": "available",
      "201": "available",
      "202": "available",
      "203": "available",
      "204": "available",
      "301": "available",
      "302": "available",
      "303": "available",
      "304": "available",
      "401": "available",
      "402": "available",
      "403": "available",
      "404": "available"
    },
    "price": {
      "101": "₦450,000,000",
      "102": "₦450,000,000",
      "103": "₦450,000,000",
      "104": "₦450,000,000",
      "201": "₦450,000,000",
      "202": "₦450,000,000",
      "203": "₦450,000,000",
      "204": "₦450,000,000",
      "301": "₦450,000,000",
      "302": "₦450,000,000",
      "303": "₦450,000,000",
      "304": "₦450,000,000",
      "401": "₦450,000,000",
      "402": "₦450,000,000",
      "403": "₦450,000,000",
      "404": "₦450,000,000"
    },
    "types": {
      "A": {
        "position": "Front",
        "rooms": [
          [
            "Lounge",
            "35 m²"
          ],
          [
            "Kitchen",
            "14 m²"
          ],
          [
            "Master bedroom",
            "24 m²"
          ],
          [
            "Bedroom 2",
            "21 m²"
          ],
          [
            "Bedroom 3",
            "16 m²"
          ],
          [
            "Bathrooms",
            "3"
          ],
          [
            "Visitors' toilet",
            "Yes"
          ],
          [
            "Boys' quarters",
            "6 m², own toilet"
          ],
          [
            "Balcony",
            "Yes"
          ]
        ]
      },
      "B": {
        "position": "Rear",
        "rooms": [
          [
            "Lounge",
            "36 m²"
          ],
          [
            "Kitchen",
            "14 m²"
          ],
          [
            "Bedroom 1",
            "24 m²"
          ],
          [
            "Bedroom 2",
            "21 m²"
          ],
          [
            "Bedroom 3",
            "15 m²"
          ],
          [
            "Bathrooms",
            "2"
          ],
          [
            "Visitors' toilet",
            "Yes"
          ],
          [
            "Boys' quarters",
            "6 m², own toilet"
          ],
          [
            "Balcony",
            "Yes"
          ]
        ]
      }
    }
  },
  "live": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSOiCvQuw_0usUSXpyMxAdUogbkhjExJlx7Rou99K87aea6b1h3O-hnWnrlRn1h2005E6i3meSQEXzF/pub?gid=2004266203&single=true&output=csv",
  "name": "Aurora Zahra Court",
  "code": "ZC",
  "phone": "2348142069558"
};

export default function Page() {
  return (
    <>
      <main id="main">
        {" "}
        <header className="ch-bar" data-astro-cid-cftlyu7v="">
          {" "}
          <a className="ch-back" href="/developments/zahra-court" data-astro-cid-cftlyu7v="">
            ← Zahra Court
          </a>
          {" "}
          <p className="ch-name" data-astro-cid-cftlyu7v="">
            <span className="display" data-astro-cid-cftlyu7v="">
              Aurora Zahra Court
            </span>
            {" "}
            <span className="soft" data-astro-cid-cftlyu7v="">
              by Aurora Hills
            </span>
          </p>
          {" "}
          <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Zahra Court."} data-development="Aurora Zahra Court" data-astro-cid-cftlyu7v="">
            <ChatIcon />
            Enquire
          </a>
          {" "}
        </header>
        {" "}
        <div className="aps aps-full" data-development="Aurora Zahra Court" data-astro-cid-fqmgjf7v="">
          {" "}
          <div className="aps-stage" data-astro-cid-fqmgjf7v="">
            {" "}
            <div className="aps-top" data-astro-cid-fqmgjf7v="">
              {" "}
              <nav className="aps-crumbs" aria-label="Where you are in the building" data-astro-cid-fqmgjf7v="" />
              {" "}
              <div className="aps-seg aps-views" role="group" aria-label="Building view" data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
            <div className="aps-view aps-building" data-astro-cid-fqmgjf7v="">
              {" "}
              <img src="/assets/zahra-court/front-view-1600.webp" width="1600" height="1012" alt="Zahra Court from Oduduwa Crescent. Tap an apartment to open it." loading="lazy" data-astro-cid-fqmgjf7v="" />
              {" "}
              <svg className="aps-hot" aria-hidden="true" data-astro-cid-fqmgjf7v="" />
              {" "}
              <p className="aps-tip" hidden data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
            <div className="aps-view aps-plan" hidden style={{ "--ar": "1.2285012285012284" } as React.CSSProperties} data-astro-cid-fqmgjf7v="">
              {" "}
              <img src="/assets/zahra-court/typical-floor-plan-1600.webp" width="1000" height="814" alt="Typical floor plan, floors 1 to 4. The front of the building is at the top: apartment 02 top left, 01 top right. Rear apartments 04 bottom left, 03 bottom right." loading="lazy" data-astro-cid-fqmgjf7v="" />
              {" "}
              <svg className="aps-hot" viewBox="0 0 1000 814" aria-hidden="true" data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="aps-panel" aria-live="polite" data-astro-cid-fqmgjf7v="">
            {" "}
            <noscript>
              <p data-astro-cid-fqmgjf7v="">
                Call +234 814 206 9558 for the homes still available at Aurora Zahra Court.
              </p>
            </noscript>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
      </main>
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}}]}"} />
      <JsonConfig data={config} />
      <Script src="/site/choose.js" strategy="afterInteractive" />
    </>
  );
}
