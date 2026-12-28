import type { Metadata } from "next";

import JsonLd from "@/components/site/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import ChatIcon from "@/components/site/ChatIcon";
import "../styles/contact.css";

export const metadata: Metadata = {
  "title": "Contact Aurora Hills | Ikeja GRA, Lagos",
  "description": "Chat, call, email or visit Aurora Hills at 19A Ajisafe Street, Ikeja GRA, Lagos. Ask us anything.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/contact"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Contact Aurora Hills | Ikeja GRA, Lagos",
    "description": "Chat, call, email or visit Aurora Hills at 19A Ajisafe Street, Ikeja GRA, Lagos. Ask us anything.",
    "url": "https://www.aurorahills.co/contact",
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
    "title": "Contact Aurora Hills | Ikeja GRA, Lagos",
    "description": "Chat, call, email or visit Aurora Hills at 19A Ajisafe Street, Ikeja GRA, Lagos. Ask us anything.",
    "images": [
      "https://www.aurorahills.co/assets/hero-belle-approach.jpg"
    ]
  },
  "other": {
    "geo.region": "NG-LA",
    "geo.placename": "Ikeja GRA, Lagos"
  }
};

export default function Page() {
  return (
    <>
      <SiteShell current="/contact">
        {" "}
        <section className="sect" data-astro-cid-uw5kdbxl="">
          {" "}
          <div className="wrap ct" data-astro-cid-uw5kdbxl="">
            {" "}
            <div data-astro-cid-uw5kdbxl="">
              {" "}
              <h1 className="display" style={{ marginBottom: "18px" }} data-astro-cid-uw5kdbxl="">
               
              </h1>
              {" "}
              <p className="lede" data-astro-cid-uw5kdbxl="">
                Tell us what you&apos;re looking for, whether to live in or to invest in.
              </p>
              {" "}
              <p style={{ marginTop: "28px" }} data-astro-cid-uw5kdbxl="">
                <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like to hear about your developments."} data-astro-cid-uw5kdbxl="">
                  <ChatIcon />
                  Enquire now
                </a>
              </p>
              {" "}
            </div>
            {" "}
            <dl className="ch" data-astro-cid-uw5kdbxl="">
              <div data-astro-cid-uw5kdbxl="">
                <dt data-astro-cid-uw5kdbxl="">
                  Call
                </dt>
                <dd data-astro-cid-uw5kdbxl="">
                  <a href="tel:+2348142069558" data-astro-cid-uw5kdbxl="">
                    +234 814 206 9558
                  </a>
                </dd>
              </div>
              <div data-astro-cid-uw5kdbxl="">
                <dt data-astro-cid-uw5kdbxl="">
                  Email
                </dt>
                <dd data-astro-cid-uw5kdbxl="">
                  <a href="mailto:hello@aurorahills.co?subject=Residence%20enquiry" data-astro-cid-uw5kdbxl="">
                    hello@aurorahills.co
                  </a>
                </dd>
              </div>
              <div data-astro-cid-uw5kdbxl="">
                <dt data-astro-cid-uw5kdbxl="">
                  Visit
                </dt>
                <dd data-astro-cid-uw5kdbxl="">
                  19A Ajisafe Street, Ikeja GRA, Lagos
                  <br data-astro-cid-uw5kdbxl="" />
                  <a className="link" href="https://maps.google.com/?q=19A+Ajisafe+Street,+Ikeja+GRA,+Lagos" data-astro-cid-uw5kdbxl="">
                    Get directions
                  </a>
                </dd>
              </div>
            </dl>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
      </SiteShell>
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}}]}"} />
    </>
  );
}
