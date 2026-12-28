import type { Metadata } from "next";
import Script from "next/script";

import JsonLd from "@/components/site/JsonLd";
import JsonConfig from "@/components/site/JsonConfig";
import ChatIcon from "@/components/site/ChatIcon";
import "../../../styles/choose.css";

export const metadata: Metadata = {
  "title": "Choose your apartment | Aurora Belle Court",
  "description": "Every home at Aurora Belle Court, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/developments/belle-court/choose"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Choose your apartment | Aurora Belle Court",
    "description": "Every home at Aurora Belle Court, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
    "url": "https://www.aurorahills.co/developments/belle-court/choose",
    "siteName": "Aurora Hills",
    "locale": "en_NG",
    "type": "website",
    "images": [
      {
        "url": "https://www.aurorahills.co/assets/hero-belle-approach.jpg",
        "alt": "Aurora Belle Court, the road approach among palm trees"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@Aurorahillshome",
    "title": "Choose your apartment | Aurora Belle Court",
    "description": "Every home at Aurora Belle Court, floor by floor, with its layout and room sizes. Pick yours and ask us in the chat.",
    "images": [
      "https://www.aurorahills.co/assets/hero-belle-approach.jpg"
    ]
  },
  "other": {
    "geo.region": "NG-LA",
    "geo.placename": "Ikeja GRA, Lagos"
  }
};

const config = {
  "data": {
    "_note": "Apartment selector for Aurora Belle Court (the building on Eso Close). Ported from the 3D Virtual Tours 'Eso Close' selector, 27 Nov 2026. Room sizes must match the architect's drawings. Tap areas: building renders on an 800-wide grid, floor plan on 1000 x 1000. Status: available, reserved or sold. Statuses and prices copied from the 'Aurora Hills Units availability' Google Sheet on 27 Nov 2026; once the sheet is published the selector reads it live and these become the fallback.",
    "draft": false,
    "draftNote": "Which two homes remain is being confirmed. Message us for live availability.",
    "intro": "12 three-bedroom apartments on 3 floors. Tap an apartment on the picture (switch to Side for the rear), or pick a floor.",
    "img": "/assets/belle-court/",
    "plan": "typical-floor-plan",
    "planSize": [
      1000,
      1000
    ],
    "planAlt": "Typical floor plan: apartments 01 and 02 on the left are at the front, 03 and 04 on the right are at the rear.",
    "views": [
      {
        "name": "Front",
        "img": "approach-view",
        "w": 800,
        "h": 533,
        "alt": "Belle Court from the approach road. Tap an apartment to open it.",
        "areas": {
          "101": "185,316 397,316 397,385 185,385",
          "102": "433,316 645,316 645,385 433,385",
          "201": "185,250 397,250 397,316 185,316",
          "202": "433,250 645,250 645,316 433,316",
          "301": "185,143 397,143 397,250 185,250",
          "302": "433,143 645,143 645,250 433,250"
        }
      },
      {
        "name": "Side",
        "img": "typical-side-view",
        "w": 800,
        "h": 640,
        "alt": "Belle Court from the side, front on the right. Tap an apartment to open it.",
        "areas": {
          "101": "282,468 500,452 500,528 282,538",
          "103": "90,481 282,468 282,538 90,548",
          "201": "282,400 500,372 500,452 282,468",
          "203": "90,425 282,400 282,468 90,481",
          "301": "282,259 500,205 500,372 282,400",
          "303": "90,306 282,259 282,400 90,425"
        }
      }
    ],
    "floors": [
      3,
      2,
      1
    ],
    "positions": [
      {
        "pos": "01",
        "type": "A",
        "points": "37,34 489,34 489,394 331,394 331,457 37,457"
      },
      {
        "pos": "02",
        "type": "A",
        "points": "37,966 489,966 489,603 331,603 331,540 37,540"
      },
      {
        "pos": "03",
        "type": "B",
        "points": "491,34 951,34 951,500 760,500 760,457 491,457"
      },
      {
        "pos": "04",
        "type": "B",
        "points": "491,966 951,966 951,500 760,500 760,540 491,540"
      }
    ],
    "status": {
      "101": "sold",
      "102": "sold",
      "103": "sold",
      "104": "reserved",
      "201": "sold",
      "202": "sold",
      "203": "sold",
      "204": "sold",
      "301": "available",
      "302": "sold",
      "303": "sold",
      "304": "sold"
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
      "304": "₦450,000,000"
    },
    "types": {
      "A": {
        "position": "Front",
        "rooms": [
          [
            "Lounge",
            "30 m²"
          ],
          [
            "Kitchen",
            "Size to follow"
          ],
          [
            "Bedroom 1",
            "15 m²"
          ],
          [
            "Bedroom 2",
            "17 m²"
          ],
          [
            "Bedroom 3",
            "14 m²"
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
            "35 m²"
          ],
          [
            "Kitchen",
            "14 m²"
          ],
          [
            "Bedroom 1",
            "21 m²"
          ],
          [
            "Bedroom 2",
            "16 m²"
          ],
          [
            "Bedroom 3",
            "19 m²"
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
            "Balcony",
            "Yes"
          ]
        ]
      }
    }
  },
  "live": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSOiCvQuw_0usUSXpyMxAdUogbkhjExJlx7Rou99K87aea6b1h3O-hnWnrlRn1h2005E6i3meSQEXzF/pub?gid=2024780264&single=true&output=csv",
  "name": "Aurora Belle Court",
  "code": "BC",
  "phone": "2348142069558"
};

export default function Page() {
  return (
    <>
      <main id="main">
        {" "}
        <header className="ch-bar" data-astro-cid-cftlyu7v="">
          {" "}
          <a className="ch-back" href="/developments/belle-court" data-astro-cid-cftlyu7v="">
            ← Belle Court
          </a>
          {" "}
          <p className="ch-name" data-astro-cid-cftlyu7v="">
            <span className="display" data-astro-cid-cftlyu7v="">
              Aurora Belle Court
            </span>
            {" "}
            <span className="soft" data-astro-cid-cftlyu7v="">
              by Aurora Hills
            </span>
          </p>
          {" "}
          <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Belle Court."} data-development="Aurora Belle Court" data-astro-cid-cftlyu7v="">
            <ChatIcon />
            Enquire
          </a>
          {" "}
        </header>
        {" "}
        <div className="aps aps-full" data-development="Aurora Belle Court" data-astro-cid-fqmgjf7v="">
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
              <img src="/assets/belle-court/approach-view-1600.webp" width="1600" height="1066" alt="Belle Court from the approach road. Tap an apartment to open it." loading="lazy" data-astro-cid-fqmgjf7v="" />
              {" "}
              <svg className="aps-hot" aria-hidden="true" data-astro-cid-fqmgjf7v="" />
              {" "}
              <p className="aps-tip" hidden data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
            <div className="aps-view aps-plan" hidden style={{ "--ar": "1" } as React.CSSProperties} data-astro-cid-fqmgjf7v="">
              {" "}
              <img src="/assets/belle-court/typical-floor-plan-1600.webp" width="1000" height="1000" alt="Typical floor plan: apartments 01 and 02 on the left are at the front, 03 and 04 on the right are at the rear." loading="lazy" data-astro-cid-fqmgjf7v="" />
              {" "}
              <svg className="aps-hot" viewBox="0 0 1000 1000" aria-hidden="true" data-astro-cid-fqmgjf7v="" />
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="aps-panel" aria-live="polite" data-astro-cid-fqmgjf7v="">
            {" "}
            <noscript>
              <p data-astro-cid-fqmgjf7v="">
                Call +234 814 206 9558 for the homes still available at Aurora Belle Court.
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
