import type { Metadata } from "next";
import Script from "next/script";

import JsonLd from "@/components/site/JsonLd";
import JsonConfig from "@/components/site/JsonConfig";
import SiteShell from "@/components/site/SiteShell";
import ChatIcon from "@/components/site/ChatIcon";
import "../styles/buying.css";

export const metadata: Metadata = {
  "title": "Find your home in Ikeja GRA | Aurora Hills",
  "description": "How buying an Aurora home in Ikeja GRA works: a Lagos State C of O on every development, a deed for your home, and a deposit then instalments.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/buying"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Find your home in Ikeja GRA | Aurora Hills",
    "description": "How buying an Aurora home in Ikeja GRA works: a Lagos State C of O on every development, a deed for your home, and a deposit then instalments.",
    "url": "https://www.aurorahills.co/buying",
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
    "title": "Find your home in Ikeja GRA | Aurora Hills",
    "description": "How buying an Aurora home in Ikeja GRA works: a Lagos State C of O on every development, a deed for your home, and a deposit then instalments.",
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
  "options": [
    {
      "id": "zahra-court",
      "code": "ZC",
      "name": "Aurora Zahra Court",
      "street": "Oduduwa Crescent",
      "year": 2028,
      "type": "apartment",
      "price": 450,
      "available": "2 homes remaining",
      "img": "/assets/zahra-exterior.jpg"
    },
    {
      "id": "crescent-court",
      "code": "CC",
      "name": "Aurora Crescent Court",
      "street": "Oduduwa Crescent",
      "year": 2027,
      "type": "penthouse",
      "price": 800,
      "available": "2 homes remaining",
      "img": "/assets/crescent-exterior-v2.jpg"
    },
    {
      "id": "signature-ii",
      "code": "S2",
      "name": "Aurora Signature II",
      "street": "Oduduwa Crescent",
      "year": 2027,
      "type": "apartment",
      "price": 450,
      "available": "1 of 12 remaining",
      "img": "/assets/signature2-approach.jpg"
    },
    {
      "id": "signature-ii",
      "code": "S2",
      "name": "Aurora Signature II",
      "street": "Oduduwa Crescent",
      "year": 2027,
      "type": "penthouse",
      "price": 1000,
      "available": "2 of 2 remaining",
      "img": "/assets/signature2-approach.jpg"
    },
    {
      "id": "belle-court",
      "code": "BC",
      "name": "Aurora Belle Court",
      "street": "Eso Close",
      "year": 2026,
      "type": "apartment",
      "price": 450,
      "available": "1 of 12 remaining",
      "img": "/assets/hero-belle-approach.jpg"
    },
    {
      "id": "signature-i",
      "code": "S1",
      "name": "Aurora Signature I",
      "street": "Oduduwa Crescent",
      "year": 2026,
      "type": "apartment",
      "price": 450,
      "available": "1 home remaining",
      "img": "/assets/signature1-exterior.jpg"
    }
  ]
};

export default function Page() {
  return (
    <>
      <SiteShell current="/buying">
        {" "}
        <section className="fd" data-astro-cid-fm4pl7f2="">
          {" "}
          <img id="fd-img" src="/assets/signature2-exterior3.jpg" alt="" width="1280" height="1024" data-astro-cid-fm4pl7f2="" />
          {" "}
          <form className="fd-desk" id="finder" aria-labelledby="fd-title" data-astro-cid-fm4pl7f2="">
            {" "}
            <h1 className="display" id="fd-title" data-astro-cid-fm4pl7f2="">
              Find your home in Ikeja GRA
            </h1>
            {" "}
            <p className="soft" data-astro-cid-fm4pl7f2="">
              Tell us what you&apos;re looking for. You&apos;ll see what&apos;s available, and your request goes to our assistant in the chat.
            </p>
            {" "}
            <fieldset data-astro-cid-fm4pl7f2="">
              <legend data-astro-cid-fm4pl7f2="">
                Home
              </legend>
              <div className="seg" data-astro-cid-fm4pl7f2="">
                {" "}
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="type" value={"apartment"} defaultChecked data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    Apartment
                  </span>
                </label>
                {" "}
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="type" value={"penthouse"} data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    Penthouse
                  </span>
                </label>
                {" "}
              </div>
            </fieldset>
            {" "}
            <fieldset data-astro-cid-fm4pl7f2="">
              <legend data-astro-cid-fm4pl7f2="">
                Budget
              </legend>
              <div className="seg" data-astro-cid-fm4pl7f2="">
                {" "}
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="budget" value={"600"} data-label="₦450m to ₦600m" defaultChecked data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    ₦450m to ₦600m
                  </span>
                </label>
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="budget" value={"1000"} data-label="₦600m to ₦1bn" data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    ₦600m to ₦1bn
                  </span>
                </label>
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="budget" value={"100000"} data-label="₦1bn and above" data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    ₦1bn and above
                  </span>
                </label>
                {" "}
              </div>
            </fieldset>
            {" "}
            <fieldset data-astro-cid-fm4pl7f2="">
              <legend data-astro-cid-fm4pl7f2="">
                Ready by
              </legend>
              <div className="seg" data-astro-cid-fm4pl7f2="">
                {" "}
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="ready" value={"2026"} data-label="this year" data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    This year
                  </span>
                </label>
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="ready" value={"2027"} data-label="by 2027" defaultChecked data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    2027
                  </span>
                </label>
                <label data-astro-cid-fm4pl7f2="">
                  <input type="radio" name="ready" value={"2028"} data-label="by 2028" data-astro-cid-fm4pl7f2="" />
                  <span data-astro-cid-fm4pl7f2="">
                    2028
                  </span>
                </label>
                {" "}
              </div>
            </fieldset>
            {" "}
            <div className="matches" id="matches" aria-live="polite" data-astro-cid-fm4pl7f2="" />
            {" "}
            <div className="msg" data-astro-cid-fm4pl7f2="">
              <p className="soft" data-astro-cid-fm4pl7f2="">
                Your message
              </p>
              <q id="fd-msg" data-astro-cid-fm4pl7f2="" />
            </div>
            {" "}
            <div data-astro-cid-fm4pl7f2="">
              <a className="btn" id="fd-send" href="#chat" data-chat={"Hello Aurora Hills, I'm looking for a home in Ikeja GRA."} data-astro-cid-fm4pl7f2="">
                <ChatIcon />
                Ask in chat
              </a>
            </div>
            {" "}
          </form>
          {" "}
        </section>
        {" "}
        <section className="sect paper" data-astro-cid-b4tewuye="">
          {" "}
          <div className="wrap" data-astro-cid-b4tewuye="">
            {" "}
            <h2 className="display" data-astro-cid-b4tewuye="">
              How buying works
            </h2>
            {" "}
            <ol className="bs-steps" data-astro-cid-b4tewuye="">
              <li data-astro-cid-b4tewuye="">
                {" "}
                <h3 className="display" data-astro-cid-b4tewuye="">
                  Chat with us
                </h3>
                {" "}
                <p className="soft" data-astro-cid-b4tewuye="">
                  Send us the development or the kind of home you have in mind.
                </p>
                {" "}
              </li>
              <li data-astro-cid-b4tewuye="">
                {" "}
                <h3 className="display" data-astro-cid-b4tewuye="">
                  See the home
                </h3>
                {" "}
                <p className="soft" data-astro-cid-b4tewuye="">
                  Visit privately, or take a live video tour with our team from wherever you live.
                </p>
                {" "}
              </li>
              <li data-astro-cid-b4tewuye="">
                {" "}
                <h3 className="display" data-astro-cid-b4tewuye="">
                  Meet Aurora Hills
                </h3>
                {" "}
                <p className="soft" data-astro-cid-b4tewuye="">
                  A private meeting to go through the home, the documents and the payment plan.
                </p>
                {" "}
              </li>
            </ol>
            {" "}
            <div className="bs-paper" data-astro-cid-b4tewuye="">
              {" "}
              <div data-astro-cid-b4tewuye="">
                {" "}
                <h3 className="display" data-astro-cid-b4tewuye="">
                  The paperwork, plainly
                </h3>
                {" "}
                <p className="soft" data-astro-cid-b4tewuye="">
                  Every Aurora development holds a Lagos State Certificate of Occupancy, and each buyer receives a deed of assignment for their home. At a private meeting, we go through the documents with you before you commit.
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sect" data-astro-cid-fm4pl7f2="">
          {" "}
          <div className="wrap pay" data-astro-cid-fm4pl7f2="">
            {" "}
            <div data-astro-cid-fm4pl7f2="">
              {" "}
              <h2 className="display" data-astro-cid-fm4pl7f2="">
                A deposit, then instalments
              </h2>
              {" "}
              <p className="lede" data-astro-cid-fm4pl7f2="">
                Every development can be bought with a deposit, then instalments until completion. We set out the figures for your chosen home at a private meeting with Aurora Hills.
              </p>
              {" "}
            </div>
            {" "}
            <div data-astro-cid-fm4pl7f2="">
              {" "}
              <h2 className="display" data-astro-cid-fm4pl7f2="">
                Buying from abroad
              </h2>
              {" "}
              <p className="lede" data-astro-cid-fm4pl7f2="">
                You don&apos;t need to be in Lagos to see a home. A member of our team will walk you through it on a live video call, and the documents can be reviewed at a private meeting.
              </p>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sect paper" data-astro-cid-z6gx6xcw="">
          {" "}
          <div className="wrap faq" data-astro-cid-z6gx6xcw="">
            {" "}
            <h2 className="display" data-astro-cid-z6gx6xcw="">
              Questions buyers ask
            </h2>
            {" "}
            <div data-astro-cid-z6gx6xcw="">
              {" "}
              <details data-astro-cid-z6gx6xcw="">
                {" "}
                <summary data-astro-cid-z6gx6xcw="">
                  Is the title secure?
                </summary>
                {" "}
                <p className="soft" data-astro-cid-z6gx6xcw="">
                  Every development holds a Lagos State Certificate of Occupancy, and you receive a deed of assignment for your own home.
                </p>
                {" "}
              </details>
              <details data-astro-cid-z6gx6xcw="">
                {" "}
                <summary data-astro-cid-z6gx6xcw="">
                  Can I pay in stages?
                </summary>
                {" "}
                <p className="soft" data-astro-cid-z6gx6xcw="">
                  Yes. Pay a deposit, then instalments until completion. Other arrangements can be discussed at a private meeting with Aurora Hills.
                </p>
                {" "}
              </details>
              <details data-astro-cid-z6gx6xcw="">
                {" "}
                <summary data-astro-cid-z6gx6xcw="">
                  I live abroad. Can I still see the home?
                </summary>
                {" "}
                <p className="soft" data-astro-cid-z6gx6xcw="">
                  Yes. A member of our team will walk you through it on a live video call, at a time that suits you.
                </p>
                {" "}
              </details>
              <details data-astro-cid-z6gx6xcw="">
                {" "}
                <summary data-astro-cid-z6gx6xcw="">
                  Who looks after the building?
                </summary>
                {" "}
                <p className="soft" data-astro-cid-z6gx6xcw="">
                  Every development is serviced, with facility management, 24-hour power and round-the-clock security.
                </p>
                {" "}
              </details>
              <details data-astro-cid-z6gx6xcw="">
                {" "}
                <summary data-astro-cid-z6gx6xcw="">
                  Where are the prices?
                </summary>
                {" "}
                <p className="soft" data-astro-cid-z6gx6xcw="">
                  Homes start from ₦450 million, and each development page shows its own starting price. Chat with us for current prices on the homes you like.
                </p>
                {" "}
              </details>
              <details data-astro-cid-z6gx6xcw="">
                {" "}
                <summary data-astro-cid-z6gx6xcw="">
                  What does buying off-plan mean?
                </summary>
                {" "}
                <p className="soft" data-astro-cid-z6gx6xcw="">
                  You buy before completion: a deposit, then instalments until handover. Golf View was handed over on the date we set, and it is the record we build to.
                </p>
                {" "}
              </details>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
      </SiteShell>
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Is the title secure?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every development holds a Lagos State Certificate of Occupancy, and you receive a deed of assignment for your own home.\"}},{\"@type\":\"Question\",\"name\":\"Can I pay in stages?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Pay a deposit, then instalments until completion. Other arrangements can be discussed at a private meeting with Aurora Hills.\"}},{\"@type\":\"Question\",\"name\":\"I live abroad. Can I still see the home?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. A member of our team will walk you through it on a live video call, at a time that suits you.\"}},{\"@type\":\"Question\",\"name\":\"Who looks after the building?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every development is serviced, with facility management, 24-hour power and round-the-clock security.\"}},{\"@type\":\"Question\",\"name\":\"Where are the prices?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Homes start from ₦450 million, and each development page shows its own starting price. Chat with us for current prices on the homes you like.\"}},{\"@type\":\"Question\",\"name\":\"What does buying off-plan mean?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"You buy before completion: a deposit, then instalments until handover. Golf View was handed over on the date we set, and it is the record we build to.\"}}]}"} />
      <JsonConfig data={config} />
      <Script src="/site/finder.js" strategy="afterInteractive" />
    </>
  );
}
