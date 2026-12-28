import type { Metadata } from "next";

import JsonLd from "@/components/site/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import ChatIcon from "@/components/site/ChatIcon";
import "../../styles/development.css";
import "../../styles/development-page.css";

export const metadata: Metadata = {
  "title": "Aurora Crescent Court | Penthouses in Ikeja GRA",
  "description": "Two penthouses remain at Aurora Crescent Court on Oduduwa Crescent, Ikeja GRA, with boys' quarters, a pool and 24-hour power. Completing 2027.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/developments/crescent-court"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Aurora Crescent Court | Penthouses in Ikeja GRA",
    "description": "Two penthouses remain at Aurora Crescent Court on Oduduwa Crescent, Ikeja GRA, with boys' quarters, a pool and 24-hour power. Completing 2027.",
    "url": "https://www.aurorahills.co/developments/crescent-court",
    "siteName": "Aurora Hills",
    "locale": "en_NG",
    "type": "website",
    "images": [
      {
        "url": "https://www.aurorahills.co/assets/crescent-exterior-v2.jpg",
        "alt": "Aurora Crescent Court, three-quarter view at dusk, with covered parking beneath the building"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@Aurorahillshome",
    "title": "Aurora Crescent Court | Penthouses in Ikeja GRA",
    "description": "Two penthouses remain at Aurora Crescent Court on Oduduwa Crescent, Ikeja GRA, with boys' quarters, a pool and 24-hour power. Completing 2027.",
    "images": [
      "https://www.aurorahills.co/assets/crescent-exterior-v2.jpg"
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
        <div data-development="Aurora Crescent Court" data-astro-cid-cudousku="">
          {" "}
          <section className="dv-hero" data-astro-cid-cudousku="">
            {" "}
            <img src="/assets/crescent-exterior-v2.jpg" alt="Aurora Crescent Court, three-quarter view at dusk, with covered parking beneath the building" width="1600" height="1200" fetchPriority="high" style={{ viewTransitionName: "dev-crescent-court" }} data-astro-cid-cudousku="" />
            {" "}
            <div className="dv-desk" data-astro-cid-cudousku="">
              {" "}
              <nav className="crumbs soft" aria-label="Breadcrumb" data-astro-cid-cudousku="">
                <a href="/developments" data-astro-cid-cudousku="">
                  Developments
                </a>
                {" "}
                / Crescent Court
              </nav>
              {" "}
              <h1 className="display" data-astro-cid-cudousku="">
                Aurora Crescent Court
              </h1>
              {" "}
              <p className="dv-price" data-astro-cid-cudousku="">
                From ₦800 million
              </p>
              {" "}
              <p className="soft" data-astro-cid-cudousku="">
                The five terraces at Aurora Crescent Court have sold. Two penthouses remain, completing 2027.
              </p>
              {" "}
              <div className="acts" data-astro-cid-cudousku="">
                {" "}
                <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Crescent Court."} data-astro-cid-cudousku="">
                  <ChatIcon />
                  Ask about Crescent Court
                </a>
                {" "}
                <a className="link" href="#chat" data-chat={"Hello Aurora Hills, I'd like to book a private meeting about Aurora Crescent Court."} data-astro-cid-cudousku="">
                  Book a private meeting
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
                49b Oduduwa Crescent
              </b>
              <span data-astro-cid-cudousku="">
                Ikeja GRA
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                7 homes
              </b>
              <span data-astro-cid-cudousku="">
                2 remaining
              </span>
            </div>
            <div data-astro-cid-cudousku="">
              <b className="display" data-astro-cid-cudousku="">
                Boys&apos; quarters
              </b>
              <span data-astro-cid-cudousku="">
                With every penthouse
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
          <section className="sect gal-sect" aria-label="Crescent Court gallery" data-astro-cid-cudousku="">
            {" "}
            <div className="wrap gal" data-astro-cid-cudousku="">
              {" "}
              <figure data-astro-cid-cudousku="">
                {" "}
                <img src="/assets/crescent-mais-master.jpg" alt="Terrace master bedroom in Aurora Crescent Court, with a seating area and wood-panelled wall" width="1200" height="900" loading="lazy" data-astro-cid-cudousku="" />
                {" "}
                <figcaption className="soft" data-astro-cid-cudousku="">
                  Master bedroom
                </figcaption>
                {" "}
              </figure>
              <figure data-astro-cid-cudousku="">
                {" "}
                <img src="/assets/crescent-mais-kitchen.jpg" alt="Terrace kitchen in Aurora Crescent Court, with glass-fronted cabinets" width="1200" height="900" loading="lazy" data-astro-cid-cudousku="" />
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
              <img src="/assets/crescent-pent-lounge.jpg" alt="Penthouse lounge in Aurora Crescent Court, with a sculptural pendant light and floor-to-ceiling windows" width="1200" height="1500" loading="lazy" data-astro-cid-cudousku="" />
              {" "}
              <div data-astro-cid-cudousku="">
                {" "}
                <h2 className="display" data-astro-cid-cudousku="">
                  About Crescent Court
                </h2>
                {" "}
                <p className="lede" data-astro-cid-cudousku="">
                  Seven homes in all: five four-bedroom terraces, now sold, and two penthouses. Each penthouse has a private balcony and open-plan living from lounge to dining, with every bedroom en suite, a fully fitted kitchen, its own boys&apos; quarters and two parking spaces beneath the building.
                </p>
                {" "}
                <p className="lede" style={{ marginTop: "18px" }} data-astro-cid-cudousku="">
                  Crescent Court sits behind a landscaped forecourt, with covered parking beneath. Residents share a swimming pool, and power runs 24 hours a day. Water is treated on site, CCTV and security run day and night, and fibre and cable TV are wired to every home.
                </p>
                {" "}
                <p className="soft" style={{ marginTop: "18px" }} data-astro-cid-cudousku="">
                  49b Oduduwa Crescent, the same street as Zahra Court and both Signature buildings.
                </p>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
          <section className="sect paper" aria-labelledby="avail-title" data-astro-cid-cudousku="">
            {" "}
            <div className="wrap" data-astro-cid-cudousku="">
              {" "}
              <h2 className="display" id="avail-title" data-astro-cid-cudousku="">
                What is available
              </h2>
              {" "}
              <div className="units" data-astro-cid-cudousku="">
                {" "}
                <div className="unit" data-astro-cid-cudousku="">
                  {" "}
                  <div data-astro-cid-cudousku="">
                    {" "}
                    <h3 className="display" data-astro-cid-cudousku="">
                      Penthouse
                    </h3>
                    {" "}
                    <p className="soft" data-astro-cid-cudousku="">
                      With boys&apos; quarters · from ₦800 million · completing 2027
                    </p>
                    {" "}
                  </div>
                  {" "}
                  <div className="unit-act" data-astro-cid-cudousku="">
                    {" "}
                    <span className="status few" data-astro-cid-cudousku="">
                      2 homes remaining
                    </span>
                    {" "}
                    <button type="button" className="link share" data-share="Aurora Crescent Court" data-astro-cid-cudousku="">
                      Share this home
                    </button>
                    {" "}
                  </div>
                  {" "}
                </div>
                <div className="unit" data-astro-cid-cudousku="">
                  {" "}
                  <div data-astro-cid-cudousku="">
                    {" "}
                    <h3 className="display" data-astro-cid-cudousku="">
                      Terraces
                    </h3>
                    {" "}
                    <p className="soft" data-astro-cid-cudousku="">
                      Five four-bedroom homes
                    </p>
                    {" "}
                  </div>
                  {" "}
                  <div className="unit-act" data-astro-cid-cudousku="">
                    {" "}
                    <span className="status sold" data-astro-cid-cudousku="">
                      Sold
                    </span>
                    {" "}
                  </div>
                  {" "}
                </div>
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
                <a href="/developments/signature-ii" data-astro-cid-cudousku="">
                  {" "}
                  <img src="/assets/signature2-approach.jpg" alt="" width="600" height="450" loading="lazy" style={{ viewTransitionName: "dev-signature-ii" }} data-astro-cid-cudousku="" />
                  {" "}
                  <b data-astro-cid-cudousku="">
                    Signature II
                  </b>
                  {" "}
                  <span className="soft" data-astro-cid-cudousku="">
                    3 homes remaining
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
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}},{\"@type\":\"Residence\",\"@id\":\"https://www.aurorahills.co/developments/crescent-court#residence\",\"name\":\"Aurora Crescent Court\",\"description\":\"Seven homes in all: five four-bedroom terraces, now sold, and two penthouses. Each penthouse has a private balcony and open-plan living from lounge to dining, with every bedroom en suite, a fully fitted kitchen, its own boys' quarters and two parking spaces beneath the building.\",\"url\":\"https://www.aurorahills.co/developments/crescent-court\",\"image\":[\"https://www.aurorahills.co/assets/crescent-exterior-v2.jpg\",\"https://www.aurorahills.co/assets/crescent-pent-lounge.jpg\",\"https://www.aurorahills.co/assets/crescent-mais-master.jpg\",\"https://www.aurorahills.co/assets/crescent-mais-kitchen.jpg\"],\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"Oduduwa Crescent, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"}},{\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://www.aurorahills.co/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Developments\",\"item\":\"https://www.aurorahills.co/developments\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"Aurora Crescent Court\",\"item\":\"https://www.aurorahills.co/developments/crescent-court\"}]}]}"} />
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Is the title secure?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every development holds a Lagos State Certificate of Occupancy, and you receive a deed of assignment for your own home.\"}},{\"@type\":\"Question\",\"name\":\"Can I pay in stages?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. Pay a deposit, then instalments until completion. Other arrangements can be discussed at a private meeting with Aurora Hills.\"}},{\"@type\":\"Question\",\"name\":\"I live abroad. Can I still see the home?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes. A member of our team will walk you through it on a live video call, at a time that suits you.\"}},{\"@type\":\"Question\",\"name\":\"Who looks after the building?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Every development is serviced, with facility management, 24-hour power and round-the-clock security.\"}},{\"@type\":\"Question\",\"name\":\"Where are the prices?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Homes start from ₦450 million, and each development page shows its own starting price. Chat with us for current prices on the homes you like.\"}}]}"} />
    </>
  );
}
