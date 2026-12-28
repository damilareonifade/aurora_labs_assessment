import type { Metadata } from "next";

import JsonLd from "@/components/site/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import ChatIcon from "@/components/site/ChatIcon";
import "../../styles/development.css";
import "../../styles/development-page.css";

export const metadata: Metadata = {
  "title": "Aurora Signature II | Apartments and penthouses, Ikeja GRA",
  "description": "Twelve three-bedroom apartments and two four-bedroom penthouses at 63 Oduduwa Crescent, Ikeja GRA. Pool, gym, lift. Completing 2027.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/developments/signature-ii"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Aurora Signature II | Apartments and penthouses, Ikeja GRA",
    "description": "Twelve three-bedroom apartments and two four-bedroom penthouses at 63 Oduduwa Crescent, Ikeja GRA. Pool, gym, lift. Completing 2027.",
    "url": "https://www.aurorahills.co/developments/signature-ii",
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
    "title": "Aurora Signature II | Apartments and penthouses, Ikeja GRA",
    "description": "Twelve three-bedroom apartments and two four-bedroom penthouses at 63 Oduduwa Crescent, Ikeja GRA. Pool, gym, lift. Completing 2027.",
    "images": [
      "https://www.aurorahills.co/assets/signature2-approach.jpg"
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
      <SiteShell current="/developments">
        {" "}
        <div data-development="Aurora Signature II" data-astro-cid-cudousku="">
          {" "}
          <section className="dv-hero" data-astro-cid-cudousku="">
            {" "}
            <img src="/assets/signature2-approach.jpg" alt="Aurora Signature II seen head-on from the approach" width="1600" height="1200" fetchPriority="high" style={{ viewTransitionName: "dev-signature-ii" }} data-astro-cid-cudousku="" />
            {" "}
            <div className="dv-desk" data-astro-cid-cudousku="">
              {" "}
              <nav className="crumbs soft" aria-label="Breadcrumb" data-astro-cid-cudousku="">
                <a href="/developments" data-astro-cid-cudousku="">
                  Developments
                </a>
                {" "}
                / Signature II
              </nav>
              {" "}
              <h1 className="display" data-astro-cid-cudousku="">
                Aurora Signature II
              </h1>
              {" "}
              <p className="dv-price" data-astro-cid-cudousku="">
                From ₦450 million
              </p>
              {" "}
              <p className="soft" data-astro-cid-cudousku="">
                Twelve apartments on floors one to three, two penthouses on the fourth, and a pool and gym below. Completing 2027.
              </p>
              {" "}
              <div className="acts" data-astro-cid-cudousku="">
                {" "}
                <a className="btn" href="/developments/signature-ii/choose" data-astro-cid-cudousku="">
                  Choose your home
                </a>
                {" "}
                <a className="link wa-inline" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Signature II."} data-astro-cid-cudousku="">
                  <ChatIcon />
                  Ask about Signature II
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <div className="dv-facts band" data-astro-cid-cudousku="">
            {" "}
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                63 Oduduwa Crescent
              </b>
              <span data-astro-cid-cudousku="">
                Ikeja GRA
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                14 homes
              </b>
              <span data-astro-cid-cudousku="">
                3 remaining
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                3 / 4 bedrooms
              </b>
              <span data-astro-cid-cudousku="">
                Apartment / penthouse, with boys&apos; quarters
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                132 / 241 sqm
              </b>
              <span data-astro-cid-cudousku="">
                Apartment / penthouse
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                2027
              </b>
              <span data-astro-cid-cudousku="">
                Completion
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                Lagos State C of O
              </b>
              <span data-astro-cid-cudousku="">
                Title
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <section className="sect gal-sect" aria-label="Signature II gallery" data-astro-cid-cudousku="">
            {" "}
            <div className="wrap gal" data-astro-cid-cudousku="">
              {" "}
              <figure data-astro-cid-cudousku="">
                {" "}
                <img src="/assets/signature2-lounge.jpg" alt="Family lounge in Aurora Signature II, with a corner sofa and full-height window" width="1200" height="900" loading="lazy" data-astro-cid-cudousku="" />
                {" "}
                <figcaption className="soft" data-astro-cid-cudousku="">
                  Family lounge
                </figcaption>
                {" "}
              </figure>
              <figure data-astro-cid-cudousku="">
                {" "}
                <img src="/assets/signature2-master.jpg" alt="Master bedroom in Aurora Signature II, with an upholstered bed and wood-panelled wardrobes" width="1200" height="900" loading="lazy" data-astro-cid-cudousku="" />
                {" "}
                <figcaption className="soft" data-astro-cid-cudousku="">
                  Master bedroom
                </figcaption>
                {" "}
              </figure>
              <figure data-astro-cid-cudousku="">
                {" "}
                <img src="/assets/signature2-kitchen.jpg" alt="Kitchen in Aurora Signature II, with a marble-topped island" width="1200" height="900" loading="lazy" data-astro-cid-cudousku="" />
                {" "}
                <figcaption className="soft" data-astro-cid-cudousku="">
                  Kitchen
                </figcaption>
                {" "}
              </figure>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sect" data-astro-cid-cudousku="">
            {" "}
            <div className="wrap dv-homes" data-astro-cid-cudousku="">
              {" "}
              <img src="/assets/signature2-exterior3.jpg" alt="Aurora Signature II, three-quarter view of the residence at dusk" width="1200" height="1500" loading="lazy" data-astro-cid-cudousku="" />
              {" "}
              <div data-astro-cid-cudousku="">
                {" "}
                <h2 className="display" data-astro-cid-cudousku="">
                  About Signature II
                </h2>
                {" "}
                <p className="lede" data-astro-cid-cudousku="">
                  Twelve three-bedroom apartments of 132 square metres fill floors one to three. The fourth floor holds two four-bedroom penthouses of 241 square metres, each with its own boys&apos; quarters on that floor. The apartments&apos; boys&apos; quarters are on the ground floor. Every bedroom is en suite, and every kitchen comes fully fitted. If you prefer, a rear apartment can be arranged as a two-bedroom plus a one-bedroom.
                </p>
                {" "}
                <p className="lede" style={{ marginTop: "18px" }} data-astro-cid-cudousku="">
                  The ground floor holds the parking, the apartments&apos; boys&apos; quarters, a swimming pool and a gym, and a lift serves the four floors above. Power runs 24 hours a day, water is treated on site, and CCTV and security run day and night. Fibre and cable TV are wired to every home.
                </p>
                {" "}
                <p className="soft" style={{ marginTop: "18px" }} data-astro-cid-cudousku="">
                  63 Oduduwa Crescent, next door to Signature I. Crescent Court and Zahra Court are on the same street.
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sect paper" aria-labelledby="choose-title" data-astro-cid-cudousku="">
            {" "}
            <div className="wrap pick" data-astro-cid-cudousku="">
              {" "}
              <a className="pick-img" href="/developments/signature-ii/choose" data-astro-cid-cudousku="">
                <img src="/assets/signature-ii/road-view-1600.webp" alt="Aurora Signature II from the approach road" width="1600" height="1066" loading="lazy" data-astro-cid-cudousku="" />
              </a>
              {" "}
              <div data-astro-cid-cudousku="">
                {" "}
                <h2 className="display" id="choose-title" data-astro-cid-cudousku="">
                  Choose your apartment
                </h2>
                {" "}
                <p className="lede" data-astro-cid-cudousku="">
                  See every home in the building, floor by floor, with its layout, room sizes and what is still available.
                </p>
                {" "}
                <p style={{ marginTop: "28px" }} data-astro-cid-cudousku="">
                  <a className="btn" href="/developments/signature-ii/choose" data-astro-cid-cudousku="">
                    Choose your home
                  </a>
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sect" data-astro-cid-b4tewuye="">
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
                <div className="bs-cta" data-astro-cid-b4tewuye="">
                  {" "}
                  <p className="display" data-astro-cid-b4tewuye="">
                    Ask us anything.
                  </p>
                  {" "}
                  <p className="soft" data-astro-cid-b4tewuye="">
                    Tell us what you&apos;re looking for, whether to live in or to invest in.
                  </p>
                  {" "}
                  <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like to hear about your developments."} data-astro-cid-b4tewuye="">
                    <ChatIcon />
                    Enquire now
                  </a>
                  {" "}
                </div>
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
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sect" data-astro-cid-cudousku="">
            {" "}
            <div className="wrap" data-astro-cid-cudousku="">
              {" "}
              <h2 className="display" data-astro-cid-cudousku="">
                Other Aurora addresses
              </h2>
              {" "}
              <div className="more" data-astro-cid-cudousku="">
                {" "}
                <a href="/developments/zahra-court" data-astro-cid-cudousku="">
                  {" "}
                  <img src="/assets/zahra-exterior.jpg" alt="" width="600" height="450" loading="lazy" style={{ viewTransitionName: "dev-zahra-court" }} data-astro-cid-cudousku="" />
                  {" "}
                  <b data-astro-cid-cudousku="">
                    Zahra Court
                  </b>
                  {" "}
                  <span className="soft" data-astro-cid-cudousku="">
                    2 homes remaining
                  </span>
                  {" "}
                </a>
                <a href="/developments/crescent-court" data-astro-cid-cudousku="">
                  {" "}
                  <img src="/assets/crescent-exterior-v2.jpg" alt="" width="600" height="450" loading="lazy" style={{ viewTransitionName: "dev-crescent-court" }} data-astro-cid-cudousku="" />
                  {" "}
                  <b data-astro-cid-cudousku="">
                    Crescent Court
                  </b>
                  {" "}
                  <span className="soft" data-astro-cid-cudousku="">
                    2 homes remaining
                  </span>
                  {" "}
                </a>
                <a href="/developments/belle-court" data-astro-cid-cudousku="">
                  {" "}
                  <img src="/assets/hero-belle-approach.jpg" alt="" width="600" height="450" loading="lazy" style={{ viewTransitionName: "dev-belle-court" }} data-astro-cid-cudousku="" />
                  {" "}
                  <b data-astro-cid-cudousku="">
                    Belle Court
                  </b>
                  {" "}
                  <span className="soft" data-astro-cid-cudousku="">
                    1 home remaining
                  </span>
                  {" "}
                </a>
                <a href="/developments/signature-i" data-astro-cid-cudousku="">
                  {" "}
                  <img src="/assets/signature1-exterior.jpg" alt="" width="600" height="450" loading="lazy" style={{ viewTransitionName: "dev-signature-i" }} data-astro-cid-cudousku="" />
                  {" "}
                  <b data-astro-cid-cudousku="">
                    Signature I
                  </b>
                  {" "}
                  <span className="soft" data-astro-cid-cudousku="">
                    1 home remaining
                  </span>
                  {" "}
                </a>
                <a href="/developments/golf-view" data-astro-cid-cudousku="">
                  {" "}
                  <img src="/assets/golf-aerial.jpg" alt="" width="600" height="450" loading="lazy" style={{ viewTransitionName: "dev-golf-view" }} data-astro-cid-cudousku="" />
                  {" "}
                  <b data-astro-cid-cudousku="">
                    Golf View
                  </b>
                  {" "}
                  <span className="soft" data-astro-cid-cudousku="">
                    Sold out
                  </span>
                  {" "}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
        </div>
        {" "}
      </SiteShell>
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}},{\"@type\":\"Residence\",\"@id\":\"https://www.aurorahills.co/developments/signature-ii#residence\",\"name\":\"Aurora Signature II\",\"description\":\"Twelve three-bedroom apartments of 132 square metres fill floors one to three. The fourth floor holds two four-bedroom penthouses of 241 square metres, each with its own boys' quarters on that floor. The apartments' boys' quarters are on the ground floor. Every bedroom is en suite, and every kitchen comes fully fitted. If you prefer, a rear apartment can be arranged as a two-bedroom plus a one-bedroom.\",\"url\":\"https://www.aurorahills.co/developments/signature-ii\",\"image\":[\"https://www.aurorahills.co/assets/signature2-approach.jpg\",\"https://www.aurorahills.co/assets/signature2-exterior3.jpg\",\"https://www.aurorahills.co/assets/signature2-lounge.jpg\",\"https://www.aurorahills.co/assets/signature2-master.jpg\",\"https://www.aurorahills.co/assets/signature2-kitchen.jpg\"],\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Oduduwa Crescent, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"}},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.aurorahills.co/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Developments\",\"item\":\"https://www.aurorahills.co/developments\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Aurora Signature II\",\"item\":\"https://www.aurorahills.co/developments/signature-ii\"}]}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Is the title secure?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every development holds a Lagos State Certificate of Occupancy, and you receive a deed of assignment for your own home.\"}},{\"@type\":\"Question\",\"name\":\"Can I pay in stages?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Pay a deposit, then instalments until completion. Other arrangements can be discussed at a private meeting with Aurora Hills.\"}},{\"@type\":\"Question\",\"name\":\"I live abroad. Can I still see the home?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. A member of our team will walk you through it on a live video call, at a time that suits you.\"}},{\"@type\":\"Question\",\"name\":\"Who looks after the building?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every development is serviced, with facility management, 24-hour power and round-the-clock security.\"}},{\"@type\":\"Question\",\"name\":\"Where are the prices?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Homes start from ₦450 million, and each development page shows its own starting price. Chat with us for current prices on the homes you like.\"}}]}"} />
    </>
  );
}
