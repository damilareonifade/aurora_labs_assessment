import type { Metadata } from "next";
import Script from "next/script";

import JsonLd from "@/components/site/JsonLd";
import JsonConfig from "@/components/site/JsonConfig";
import ChatIcon from "@/components/site/ChatIcon";
import "../../../styles/choose.css";

export const metadata: Metadata = {
  "title": "Choose your apartment | Aurora Signature II",
  "description": "Every home at Aurora Signature II, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/developments/signature-ii/choose"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Choose your apartment | Aurora Signature II",
    "description": "Every home at Aurora Signature II, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
    "url": "https://www.aurorahills.co/developments/signature-ii/choose",
    "siteName": "Aurora Hills",
    "locale": "en_NG",
    "type": "website",
    "images": [
      {
        "url": "https://www.aurorahills.co/assets/signature2-approach.jpg",
        "alt": "Aurora Signature II seen head-on from the approach"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@Aurorahillshome",
    "title": "Choose your apartment | Aurora Signature II",
    "description": "Every home at Aurora Signature II, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
    "images": [
      "https://www.aurorahills.co/assets/signature2-approach.jpg"
    ]
  },
  "other": {
    "geo.region": "NG-LA",
    "geo.placename": "Ikeja GRA, Lagos"
  }
};

const config = {
  "data": {
    "_note": "Apartment selector for Aurora Signature II, 63 Oduduwa Crescent (4 Dec 2026). Traced from the architect's renders (AURORA SIGNATURE 2 > 3D IMAGES > External) and the construction drawings (FLOOR PLANS > 63 ODUDUWA CRESCENT_ARCHITECTURAL DRAWINGS.pdf, Jan 2026). 14 homes (owner, 4 Dec 2026): floors 1-3 have four three-bedroom flats each; floor 4 has two four-bedroom penthouses. The drawings show each rear flat split into a 2-bed and a 1-bed: that is a buyer's option, not extra homes. Numbering: floor then position. Facing the building from Oduduwa Crescent: 01 front-left, 02 front-right; 03 is behind 01, 04 behind 02. Penthouses: 401 front, 402 rear. On the floor plans the road is on the left: 01 top-left, 02 bottom-left, 03 top-right, 04 bottom-right. The Side picture shows the 01/03 side (road end on the right). Status and price come from the Signature II tab of the availability sheet; the values below are only the fallback.",
    "draft": false,
    "draftNote": "",
    "intro": "12 three-bedroom apartments on floors 1 to 3, and two four-bedroom penthouses on floor 4. Tap a home on the picture (switch to Side for the rear), or pick a floor.",
    "img": "/assets/signature-ii/",
    "plan": "typical-floor-plan",
    "planSize": [
      1000,
      405
    ],
    "planAlt": "Floor plan, floors 1 to 3. The road is on the left: front apartments 01 top left and 02 bottom left, rear apartments 03 top right and 04 bottom right.",
    "floorPlans": {
      "4": {
        "plan": "penthouse-floor-plan",
        "planSize": [
          1000,
          424
        ],
        "planAlt": "Penthouse floor plan, floor 4. The road is on the left: penthouse 401 on the left, 402 on the right.",
        "note": "Two penthouses.",
        "label": "Penthouses",
        "positions": [
          {
            "pos": "01",
            "type": "PA",
            "points": "0,0 498,0 498,138 425,138 425,271 462,271 462,424 0,424"
          },
          {
            "pos": "02",
            "type": "PB",
            "points": "498,0 1000,0 1000,424 534,424 534,271 573,271 573,138 498,138"
          }
        ]
      }
    },
    "views": [
      {
        "name": "Road",
        "img": "road-view",
        "w": 800,
        "h": 640,
        "alt": "Signature II from Oduduwa Crescent. Tap a home to open it.",
        "areas": {
          "101": "205,420 388,420 388,505 205,505",
          "102": "440,420 620,420 620,505 440,505",
          "201": "205,335 388,335 388,420 205,420",
          "202": "440,335 620,335 620,420 440,420",
          "301": "205,245 388,245 388,335 205,335",
          "302": "440,245 620,245 620,335 440,335",
          "401": "212,195 612,195 612,245 212,245"
        }
      },
      {
        "name": "Side",
        "img": "side-view",
        "w": 800,
        "h": 640,
        "alt": "Signature II from the side, the road end on the right. Tap a home to open it.",
        "areas": {
          "101": "403,455 705,455 705,510 403,510",
          "103": "80,455 383,455 383,510 80,510",
          "201": "403,400 705,400 705,455 403,455",
          "203": "80,400 383,400 383,455 80,455",
          "301": "403,345 705,345 705,400 403,400",
          "303": "80,345 383,345 383,400 80,400",
          "401": "403,300 695,300 695,345 403,345",
          "402": "90,300 383,300 383,345 90,345"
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
        "points": "0,0 477,0 477,202 0,202"
      },
      {
        "pos": "02",
        "type": "A",
        "points": "0,202 477,202 477,405 0,405"
      },
      {
        "pos": "03",
        "type": "B",
        "points": "542,0 1000,0 1000,202 542,202"
      },
      {
        "pos": "04",
        "type": "B",
        "points": "542,202 1000,202 1000,405 542,405"
      }
    ],
    "status": {
      "101": "sold",
      "102": "sold",
      "103": "sold",
      "104": "sold",
      "201": "sold",
      "202": "sold",
      "203": "available",
      "204": "sold",
      "301": "sold",
      "302": "sold",
      "303": "sold",
      "304": "sold",
      "401": "available",
      "402": "available"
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
      "401": "₦1,000,000,000",
      "402": "₦1,000,000,000"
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
            "Dining",
            "Yes"
          ],
          [
            "Kitchen",
            "15 m², with pantry"
          ],
          [
            "Master bedroom",
            "20 m², walk-in wardrobe"
          ],
          [
            "Bedroom 2",
            "17 m²"
          ],
          [
            "Bedroom 3",
            "15 m²"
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
            "Ground floor, own shower and toilet"
          ]
        ]
      },
      "B": {
        "position": "Rear",
        "rooms": [
          [
            "Lounges",
            "30 m² and 21 m²"
          ],
          [
            "Kitchens",
            "Two, 8 m² each"
          ],
          [
            "Bedroom 1",
            "16 m²"
          ],
          [
            "Bedroom 2",
            "15 m²"
          ],
          [
            "Bedroom 3",
            "13 m²"
          ],
          [
            "Bathrooms",
            "3"
          ],
          [
            "Visitors' toilets",
            "2"
          ],
          [
            "Boys' quarters",
            "Ground floor, own shower and toilet"
          ],
          [
            "Can be set up as",
            "A 2-bed plus a 1-bed"
          ]
        ]
      },
      "PA": {
        "position": "Front",
        "kind": "Penthouse",
        "beds": 4,
        "rooms": [
          [
            "Lounge and dining",
            "74 m²"
          ],
          [
            "Family lounge",
            "18 m²"
          ],
          [
            "Kitchen",
            "26 m², with store"
          ],
          [
            "Master bedroom",
            "25 m²"
          ],
          [
            "Bedroom 2",
            "18 m²"
          ],
          [
            "Bedroom 3",
            "15 m²"
          ],
          [
            "Bedroom 4",
            "21 m²"
          ],
          [
            "Bathrooms",
            "4"
          ],
          [
            "Visitors' toilet",
            "Yes"
          ],
          [
            "Boys' quarters",
            "On the same floor, own bathroom"
          ]
        ]
      },
      "PB": {
        "position": "Rear",
        "kind": "Penthouse",
        "beds": 4,
        "rooms": [
          [
            "Lounge and dining",
            "74 m²"
          ],
          [
            "Family lounge",
            "18 m²"
          ],
          [
            "Kitchen",
            "26 m², with store"
          ],
          [
            "Master bedroom",
            "25 m²"
          ],
          [
            "Bedroom 2",
            "18 m²"
          ],
          [
            "Bedroom 3",
            "15 m²"
          ],
          [
            "Bedroom 4",
            "21 m²"
          ],
          [
            "Bathrooms",
            "4"
          ],
          [
            "Visitors' toilet",
            "Yes"
          ],
          [
            "Boys' quarters",
            "On the same floor, own bathroom"
          ]
        ]
      }
    }
  },
  "live": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSOiCvQuw_0usUSXpyMxAdUogbkhjExJlx7Rou99K87aea6b1h3O-hnWnrlRn1h2005E6i3meSQEXzF/pub?gid=1720000002&single=true&output=csv",
  "name": "Aurora Signature II",
  "code": "S2",
  "phone": "2348142069558"
};

export default function Page() {
  return (
    <>
      <main id="main">
        {" "}
        <header className="ch-bar" data-astro-cid-cftlyu7v="">
          {" "}
          <a className="ch-back" href="/developments/signature-ii" data-astro-cid-cftlyu7v="">
            ← Signature II
          </a>
          {" "}
          <p className="ch-name" data-astro-cid-cftlyu7v="">
            <span className="display" data-astro-cid-cftlyu7v="">
              Aurora Signature II
            </span>
            {" "}
            <span className="soft" data-astro-cid-cftlyu7v="">
              by Aurora Hills
            </span>
          </p>
          {" "}
          <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Signature II."} data-development="Aurora Signature II" data-astro-cid-cftlyu7v="">
            <ChatIcon />
            Enquire
          </a>
          {" "}
        </header>
        {" "}
        <div className="aps aps-full" data-development="Aurora Signature II" data-astro-cid-fqmgjf7v="">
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
              <img src="/assets/signature-ii/road-view-1600.webp" width="1600" height="1280" alt="Signature II from Oduduwa Crescent. Tap a home to open it." loading="lazy" data-astro-cid-fqmgjf7v="" />
              {" "}
              <svg className="aps-hot" aria-hidden="true" data-astro-cid-fqmgjf7v="" />
              {" "}
              <p className="aps-tip" hidden data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
            <div className="aps-view aps-plan" hidden style={{ "--ar": "2.4691358024691357" } as React.CSSProperties} data-astro-cid-fqmgjf7v="">
              {" "}
              <img src="/assets/signature-ii/typical-floor-plan-1600.webp" width="1000" height="405" alt="Floor plan, floors 1 to 3. The road is on the left: front apartments 01 top left and 02 bottom left, rear apartments 03 top right and 04 bottom right." loading="lazy" data-astro-cid-fqmgjf7v="" />
              {" "}
              <svg className="aps-hot" viewBox="0 0 1000 405" aria-hidden="true" data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="aps-panel" aria-live="polite" data-astro-cid-fqmgjf7v="">
            {" "}
            <noscript>
              <p data-astro-cid-fqmgjf7v="">
                Call +234 814 206 9558 for the homes still available at Aurora Signature II.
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
