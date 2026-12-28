import type { Metadata } from "next";

import JsonLd from "@/components/site/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import ChatIcon from "@/components/site/ChatIcon";
import "./styles/home.css";

export const metadata: Metadata = {
  "title": "Aurora Hills | Luxury homes in Ikeja GRA, Lagos",
  "description": "Apartments and penthouses in Ikeja GRA, Lagos, from ₦450 million. Golf View delivered on time in 2024 and sold out. Five developments now selling.",
  "alternates": {
    "canonical": "https://www.aurorahills.co/"
  },
  "robots": "index, follow, max-image-preview:large",
  "openGraph": {
    "title": "Aurora Hills | Luxury homes in Ikeja GRA, Lagos",
    "description": "Apartments and penthouses in Ikeja GRA, Lagos, from ₦450 million. Golf View delivered on time in 2024 and sold out. Five developments now selling.",
    "url": "https://www.aurorahills.co/",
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
    "title": "Aurora Hills | Luxury homes in Ikeja GRA, Lagos",
    "description": "Apartments and penthouses in Ikeja GRA, Lagos, from ₦450 million. Golf View delivered on time in 2024 and sold out. Five developments now selling.",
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
      <SiteShell>
        {" "}
        <section className="hero on-photo" aria-label="Introduction" data-astro-cid-j7pv25f6="">
          {" "}
          <div className="hero-slides" data-fade="" data-astro-cid-j7pv25f6="">
            {" "}
            <img className="on" src="/assets/zahra-front.jpg" alt="Aurora Zahra Court from the road" width="1600" height="1100" fetchPriority="high" data-astro-cid-j7pv25f6="" />
            <img src="/assets/hero-belle-approach.jpg" alt="Aurora Belle Court, the road approach among palm trees" width="1600" height="1100" loading="lazy" data-astro-cid-j7pv25f6="" />
            <img src="/assets/crescent-exterior-v2.jpg" alt="Aurora Crescent Court behind its landscaped forecourt" width="1600" height="1100" loading="lazy" data-astro-cid-j7pv25f6="" />
            {" "}
          </div>
          {" "}
          <div className="hero-copy" data-astro-cid-j7pv25f6="">
            {" "}
            <h1 className="display" data-astro-cid-j7pv25f6="">
              Homes in Ikeja GRA, delivered when we said they would be.
            </h1>
            {" "}
            <p data-astro-cid-j7pv25f6="">
              Apartments and penthouses on the quiet streets of Lagos&apos;s most established neighbourhood. From ₦450&nbsp;million.
            </p>
            {" "}
            <div className="acts" data-astro-cid-j7pv25f6="">
              {" "}
              <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like to hear about your developments."} data-astro-cid-j7pv25f6="">
                <ChatIcon />
                Ask us
              </a>
              {" "}
              <a className="btn line" href="#addresses" data-astro-cid-j7pv25f6="">
                See developments
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="hero-cards" data-astro-cid-j7pv25f6="">
            {" "}
            <a className="hero-card" href="/developments/zahra-court" data-astro-cid-j7pv25f6="">
              {" "}
              <img src="/assets/zahra-front.jpg" alt="" width="600" height="400" loading="lazy" data-astro-cid-j7pv25f6="" />
              {" "}
              <span className="hc-cap" data-astro-cid-j7pv25f6="">
                <span data-astro-cid-j7pv25f6="">
                  Zahra Court
                  <small data-astro-cid-j7pv25f6="">
                    2 homes remaining
                  </small>
                </span>
                <span aria-hidden="true" data-astro-cid-j7pv25f6="">
                  →
                </span>
              </span>
              {" "}
            </a>
            <a className="hero-card" href="/developments/crescent-court" data-astro-cid-j7pv25f6="">
              {" "}
              <img src="/assets/crescent-pent-lounge.jpg" alt="" width="600" height="400" loading="lazy" data-astro-cid-j7pv25f6="" />
              {" "}
              <span className="hc-cap" data-astro-cid-j7pv25f6="">
                <span data-astro-cid-j7pv25f6="">
                  Crescent Court
                  <small data-astro-cid-j7pv25f6="">
                    2 homes remaining
                  </small>
                </span>
                <span aria-hidden="true" data-astro-cid-j7pv25f6="">
                  →
                </span>
              </span>
              {" "}
            </a>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sect band" id="addresses" data-astro-cid-j7pv25f6="">
          {" "}
          <div className="wrap" data-astro-cid-j7pv25f6="">
            {" "}
            <h2 className="display" data-astro-cid-j7pv25f6="">
              Our portfolio
            </h2>
            {" "}
            <p className="display folio-sub" data-astro-cid-j7pv25f6="">
              Six addresses. One neighbourhood.
            </p>
            {" "}
            <p className="lede" style={{ marginBottom: "36px" }} data-astro-cid-j7pv25f6="">
              Five selling now, from ₦450 million. Golf View, delivered in 2024, has sold out. Hover over or tap a development on the map.
            </p>
            {" "}
            <p style={{ margin: "-18px 0 36px" }} data-astro-cid-j7pv25f6="">
              <a className="link" href="/developments" data-astro-cid-j7pv25f6="">
                See all developments
              </a>
            </p>
            {" "}
            <div className="smap" data-astro-cid-vibldn6f="">
              {" "}
              <div className="smap-map" data-astro-cid-vibldn6f="">
                {" "}
                <svg viewBox="230 170 760 790" role="group" aria-label="Map of Ikeja GRA showing Aurora Hills developments" data-astro-cid-vibldn6f="">
                  <image href="/map/ikeja-gra.svg" x="0" y="0" width="1200" height="1200" data-astro-cid-vibldn6f="" />
                  <text className="street" x="400" y="706" data-astro-cid-vibldn6f="">
                    Oduduwa Crescent
                  </text>
                  <text className="street" x="392" y="482" data-astro-cid-vibldn6f="">
                    Reverend Ogunbiyi Street
                  </text>
                  <rect x="755" y="281" width="24" height="24" fill="#E7BF6B" data-astro-cid-vibldn6f="" />
                  <text className="street office" x="741" y="301" textAnchor="end" data-astro-cid-vibldn6f="">
                    Our office · Ajisafe Street
                  </text>
                  <g className="pin few" data-pin="zahra-court" transform="translate(489 913)" tabIndex={0} role="button" aria-label="Aurora Zahra Court, 2 homes remaining" data-astro-cid-vibldn6f="">
                    <circle className="hit" r="46" data-astro-cid-vibldn6f="" />
                    <circle className="halo" r="26" data-astro-cid-vibldn6f="" />
                    <circle className="dot" r="15" data-astro-cid-vibldn6f="" />
                    <text x="24" y="-18" data-astro-cid-vibldn6f="">
                      Zahra Court
                    </text>
                  </g>
                  <g className="pin few on" data-pin="crescent-court" transform="translate(649 857)" tabIndex={0} role="button" aria-label="Aurora Crescent Court, 2 homes remaining" data-astro-cid-vibldn6f="">
                    <circle className="hit" r="46" data-astro-cid-vibldn6f="" />
                    <circle className="halo" r="26" data-astro-cid-vibldn6f="" />
                    <circle className="dot" r="15" data-astro-cid-vibldn6f="" />
                    <text x="24" y="-18" data-astro-cid-vibldn6f="">
                      Crescent Court
                    </text>
                  </g>
                  <g className="pin few" data-pin="signature-ii" transform="translate(367 787)" tabIndex={0} role="button" aria-label="Aurora Signature II, 3 homes remaining" data-astro-cid-vibldn6f="">
                    <circle className="hit" r="46" data-astro-cid-vibldn6f="" />
                    <circle className="halo" r="26" data-astro-cid-vibldn6f="" />
                    <circle className="dot" r="15" data-astro-cid-vibldn6f="" />
                    <text x="24" y="-18" data-astro-cid-vibldn6f="">
                      Signature II
                    </text>
                  </g>
                  <g className="pin few" data-pin="belle-court" transform="translate(809 795)" tabIndex={0} role="button" aria-label="Aurora Belle Court, 1 home remaining" data-astro-cid-vibldn6f="">
                    <circle className="hit" r="46" data-astro-cid-vibldn6f="" />
                    <circle className="halo" r="26" data-astro-cid-vibldn6f="" />
                    <circle className="dot" r="15" data-astro-cid-vibldn6f="" />
                    <text x="24" y="-18" data-astro-cid-vibldn6f="">
                      Belle Court
                    </text>
                  </g>
                  <g className="pin few" data-pin="signature-i" transform="translate(327 635)" tabIndex={0} role="button" aria-label="Aurora Signature I, 1 home remaining" data-astro-cid-vibldn6f="">
                    <circle className="hit" r="46" data-astro-cid-vibldn6f="" />
                    <circle className="halo" r="26" data-astro-cid-vibldn6f="" />
                    <circle className="dot" r="15" data-astro-cid-vibldn6f="" />
                    <text x="24" y="-18" data-astro-cid-vibldn6f="">
                      Signature I
                    </text>
                  </g>
                  <g className="pin sold" data-pin="golf-view" transform="translate(335 409)" tabIndex={0} role="button" aria-label="Aurora Golf View Residence, Sold out" data-astro-cid-vibldn6f="">
                    <circle className="hit" r="46" data-astro-cid-vibldn6f="" />
                    <circle className="halo" r="26" data-astro-cid-vibldn6f="" />
                    <circle className="dot" r="15" data-astro-cid-vibldn6f="" />
                    <text x="24" y="-18" data-astro-cid-vibldn6f="">
                      Golf View
                    </text>
                  </g>
                </svg>
                {" "}
                <p className="smap-credit" data-astro-cid-vibldn6f="">
                  Map data © OpenStreetMap contributors.
                </p>
                {" "}
              </div>
              {" "}
              <div className="smap-cards" aria-live="polite" data-astro-cid-vibldn6f="">
                {" "}
                <article className="smap-card" data-card="zahra-court" data-development="Aurora Zahra Court" hidden data-astro-cid-vibldn6f="">
                  {" "}
                  <img src="/assets/zahra-exterior.jpg" alt="Aurora Zahra Court, three-quarter view from the road, covered parking beneath the building" width="1200" height="900" loading="lazy" data-astro-cid-vibldn6f="" />
                  {" "}
                  <h3 className="display" data-astro-cid-vibldn6f="">
                    Aurora Zahra Court
                  </h3>
                  {" "}
                  <p className="soft" data-astro-cid-vibldn6f="">
                    Oduduwa Crescent · completing 2028
                  </p>
                  {" "}
                  <p className="smap-sum" data-astro-cid-vibldn6f="">
                    Sixteen serviced three-bedroom apartments with boys&apos; quarters, a pool and a gym.
                  </p>
                  {" "}
                  <p className="smap-price" data-astro-cid-vibldn6f="">
                    From ₦450 million · 2 homes remaining
                  </p>
                  {" "}
                  <div className="acts" data-astro-cid-vibldn6f="">
                    {" "}
                    <a className="link" href="/developments/zahra-court/choose" data-astro-cid-vibldn6f="">
                      Choose your apartment
                    </a>
                    {" "}
                    <a className="link wa-link" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Zahra Court."} data-astro-cid-vibldn6f="">
                      <ChatIcon />
                      Ask us
                    </a>
                    {" "}
                  </div>
                  {" "}
                </article>
                <article className="smap-card" data-card="crescent-court" data-development="Aurora Crescent Court" data-astro-cid-vibldn6f="">
                  {" "}
                  <img src="/assets/crescent-exterior-v2.jpg" alt="Aurora Crescent Court, three-quarter view at dusk, with covered parking beneath the building" width="1200" height="900" loading="lazy" data-astro-cid-vibldn6f="" />
                  {" "}
                  <h3 className="display" data-astro-cid-vibldn6f="">
                    Aurora Crescent Court
                  </h3>
                  {" "}
                  <p className="soft" data-astro-cid-vibldn6f="">
                    Oduduwa Crescent · completing 2027
                  </p>
                  {" "}
                  <p className="smap-sum" data-astro-cid-vibldn6f="">
                    Penthouses on Oduduwa Crescent, completing 2027. The terraces have sold.
                  </p>
                  {" "}
                  <p className="smap-price" data-astro-cid-vibldn6f="">
                    From ₦800 million · 2 homes remaining
                  </p>
                  {" "}
                  <div className="acts" data-astro-cid-vibldn6f="">
                    {" "}
                    <a className="link" href="/developments/crescent-court" data-astro-cid-vibldn6f="">
                      View the development
                    </a>
                    {" "}
                    <a className="link wa-link" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Crescent Court."} data-astro-cid-vibldn6f="">
                      <ChatIcon />
                      Ask us
                    </a>
                    {" "}
                  </div>
                  {" "}
                </article>
                <article className="smap-card" data-card="signature-ii" data-development="Aurora Signature II" hidden data-astro-cid-vibldn6f="">
                  {" "}
                  <img src="/assets/signature2-approach.jpg" alt="Aurora Signature II seen head-on from the approach" width="1200" height="900" loading="lazy" data-astro-cid-vibldn6f="" />
                  {" "}
                  <h3 className="display" data-astro-cid-vibldn6f="">
                    Aurora Signature II
                  </h3>
                  {" "}
                  <p className="soft" data-astro-cid-vibldn6f="">
                    Oduduwa Crescent · completing 2027
                  </p>
                  {" "}
                  <p className="smap-sum" data-astro-cid-vibldn6f="">
                    Twelve three-bedroom apartments and two four-bedroom penthouses, with a pool and a gym.
                  </p>
                  {" "}
                  <p className="smap-price" data-astro-cid-vibldn6f="">
                    From ₦450 million · 3 homes remaining
                  </p>
                  {" "}
                  <div className="acts" data-astro-cid-vibldn6f="">
                    {" "}
                    <a className="link" href="/developments/signature-ii/choose" data-astro-cid-vibldn6f="">
                      Choose your apartment
                    </a>
                    {" "}
                    <a className="link wa-link" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Signature II."} data-astro-cid-vibldn6f="">
                      <ChatIcon />
                      Ask us
                    </a>
                    {" "}
                  </div>
                  {" "}
                </article>
                <article className="smap-card" data-card="belle-court" data-development="Aurora Belle Court" hidden data-astro-cid-vibldn6f="">
                  {" "}
                  <img src="/assets/hero-belle-approach.jpg" alt="Aurora Belle Court, the road approach among palm trees" width="1200" height="900" loading="lazy" data-astro-cid-vibldn6f="" />
                  {" "}
                  <h3 className="display" data-astro-cid-vibldn6f="">
                    Aurora Belle Court
                  </h3>
                  {" "}
                  <p className="soft" data-astro-cid-vibldn6f="">
                    Eso Close · completing December 2026
                  </p>
                  {" "}
                  <p className="smap-sum" data-astro-cid-vibldn6f="">
                    Three-bedroom apartments on a private close, completing December 2026.
                  </p>
                  {" "}
                  <p className="smap-price" data-astro-cid-vibldn6f="">
                    From ₦450 million · 1 home remaining
                  </p>
                  {" "}
                  <div className="acts" data-astro-cid-vibldn6f="">
                    {" "}
                    <a className="link" href="/developments/belle-court/choose" data-astro-cid-vibldn6f="">
                      Choose your apartment
                    </a>
                    {" "}
                    <a className="link wa-link" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Belle Court."} data-astro-cid-vibldn6f="">
                      <ChatIcon />
                      Ask us
                    </a>
                    {" "}
                  </div>
                  {" "}
                </article>
                <article className="smap-card" data-card="signature-i" data-development="Aurora Signature I" hidden data-astro-cid-vibldn6f="">
                  {" "}
                  <img src="/assets/signature1-exterior.jpg" alt="Aurora Signature I, approach view" width="1200" height="900" loading="lazy" data-astro-cid-vibldn6f="" />
                  {" "}
                  <h3 className="display" data-astro-cid-vibldn6f="">
                    Aurora Signature I
                  </h3>
                  {" "}
                  <p className="soft" data-astro-cid-vibldn6f="">
                    Oduduwa Crescent · completing December 2026
                  </p>
                  {" "}
                  <p className="smap-sum" data-astro-cid-vibldn6f="">
                    Three-bedroom apartments with boys&apos; quarters, completing December 2026.
                  </p>
                  {" "}
                  <p className="smap-price" data-astro-cid-vibldn6f="">
                    From ₦450 million · 1 home remaining
                  </p>
                  {" "}
                  <div className="acts" data-astro-cid-vibldn6f="">
                    {" "}
                    <a className="link" href="/developments/signature-i" data-astro-cid-vibldn6f="">
                      View the development
                    </a>
                    {" "}
                    <a className="link wa-link" href="#chat" data-chat={"Hello Aurora Hills, I'd like pricing for Aurora Signature I."} data-astro-cid-vibldn6f="">
                      <ChatIcon />
                      Ask us
                    </a>
                    {" "}
                  </div>
                  {" "}
                </article>
                <article className="smap-card" data-card="golf-view" data-development="Aurora Golf View Residence" hidden data-astro-cid-vibldn6f="">
                  {" "}
                  <img src="/assets/golf-aerial.jpg" alt="Aerial view of Golf View Residence, photographed on site" width="1200" height="900" loading="lazy" data-astro-cid-vibldn6f="" />
                  {" "}
                  <h3 className="display" data-astro-cid-vibldn6f="">
                    Aurora Golf View Residence
                  </h3>
                  {" "}
                  <p className="soft" data-astro-cid-vibldn6f="">
                    Reverend Ogunbiyi Street · delivered September 2024
                  </p>
                  {" "}
                  <p className="smap-sum" data-astro-cid-vibldn6f="">
                    Twelve four-bedroom homes, handed over on time.
                  </p>
                  {" "}
                  <p className="smap-price" data-astro-cid-vibldn6f="">
                    Sold out
                  </p>
                  {" "}
                  <div className="acts" data-astro-cid-vibldn6f="">
                    {" "}
                    <a className="link" href="/developments/golf-view" data-astro-cid-vibldn6f="">
                      View the development
                    </a>
                    {" "}
                  </div>
                  {" "}
                </article>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <section className="sect band about" data-astro-cid-j7pv25f6="">
          {" "}
          <div className="wrap hood" data-astro-cid-j7pv25f6="">
            {" "}
            <img src="/assets/signature1-pool.jpg" alt="Residents' pool at Aurora Signature I" width="1200" height="1200" loading="lazy" data-astro-cid-j7pv25f6="" />
            {" "}
            <div data-astro-cid-j7pv25f6="">
              {" "}
              <h2 className="display" data-astro-cid-j7pv25f6="">
                About Aurora Hills
              </h2>
              {" "}
              <p className="lede" data-astro-cid-j7pv25f6="">
                Aurora Hills builds homes for the luxury market, and builds them only in Ikeja GRA, one of the Lagos mainland&apos;s most established neighbourhoods. Every development is a few streets from our office on Ajisafe Street. Golf View Residence was handed over on schedule in 2024, and all twelve of its homes have sold.
              </p>
              {" "}
              <dl className="facts-line" data-astro-cid-j7pv25f6="">
                <div data-astro-cid-j7pv25f6="">
                  <dt data-astro-cid-j7pv25f6="">
                    6
                  </dt>
                  <dd data-astro-cid-j7pv25f6="">
                    developments
                  </dd>
                </div>
                <div data-astro-cid-j7pv25f6="">
                  <dt data-astro-cid-j7pv25f6="">
                    75
                  </dt>
                  <dd data-astro-cid-j7pv25f6="">
                    homes
                  </dd>
                </div>
                <div data-astro-cid-j7pv25f6="">
                  <dt data-astro-cid-j7pv25f6="">
                    1
                  </dt>
                  <dd data-astro-cid-j7pv25f6="">
                    neighbourhood
                  </dd>
                </div>
              </dl>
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
      </SiteShell>
      <JsonLd json={"{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":[\"RealEstateAgent\",\"Organization\"],\"@id\":\"https://www.aurorahills.co/#organisation\",\"name\":\"Aurora Hills\",\"legalName\":\"Aurora Hills Limited\",\"description\":\"Property developer building luxury residences in Ikeja GRA, Lagos, Nigeria.\",\"url\":\"https://www.aurorahills.co/\",\"logo\":{\"@type\":\"ImageObject\",\"url\":\"https://www.aurorahills.co/assets/logo.png\",\"width\":500,\"height\":409},\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\",\"priceRange\":\"From ₦450,000,000\",\"currenciesAccepted\":\"NGN\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"19A Ajisafe Street, Ikeja GRA\",\"addressLocality\":\"Ikeja\",\"addressRegion\":\"Lagos\",\"addressCountry\":\"NG\"},\"areaServed\":{\"@type\":\"Place\",\"name\":\"Ikeja GRA, Lagos, Nigeria\"},\"telephone\":\"+2348142069558\",\"email\":\"hello@aurorahills.co\",\"sameAs\":[\"https://www.instagram.com/aurorahillshomes\",\"https://x.com/Aurorahillshome\",\"https://www.linkedin.com/company/aurora-hills-limited/\",\"https://web.facebook.com/profile.php?id=61574834653019\"]},{\"@type\":\"WebSite\",\"@id\":\"https://www.aurorahills.co/#website\",\"url\":\"https://www.aurorahills.co/\",\"name\":\"Aurora Hills\",\"inLanguage\":\"en-GB\",\"publisher\":{\"@id\":\"https://www.aurorahills.co/#organisation\"}},{\"@type\":\"ItemList\",\"name\":\"Aurora Hills developments\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"item\":{\"@type\":\"Residence\",\"name\":\"Aurora Zahra Court\",\"url\":\"https://www.aurorahills.co/developments/zahra-court\",\"image\":\"https://www.aurorahills.co/assets/zahra-exterior.jpg\"}},{\"@type\":\"ListItem\",\"position\":2,\"item\":{\"@type\":\"Residence\",\"name\":\"Aurora Crescent Court\",\"url\":\"https://www.aurorahills.co/developments/crescent-court\",\"image\":\"https://www.aurorahills.co/assets/crescent-exterior-v2.jpg\"}},{\"@type\":\"ListItem\",\"position\":3,\"item\":{\"@type\":\"Residence\",\"name\":\"Aurora Signature II\",\"url\":\"https://www.aurorahills.co/developments/signature-ii\",\"image\":\"https://www.aurorahills.co/assets/signature2-approach.jpg\"}},{\"@type\":\"ListItem\",\"position\":4,\"item\":{\"@type\":\"Residence\",\"name\":\"Aurora Belle Court\",\"url\":\"https://www.aurorahills.co/developments/belle-court\",\"image\":\"https://www.aurorahills.co/assets/hero-belle-approach.jpg\"}},{\"@type\":\"ListItem\",\"position\":5,\"item\":{\"@type\":\"Residence\",\"name\":\"Aurora Signature I\",\"url\":\"https://www.aurorahills.co/developments/signature-i\",\"image\":\"https://www.aurorahills.co/assets/signature1-exterior.jpg\"}},{\"@type\":\"ListItem\",\"position\":6,\"item\":{\"@type\":\"Residence\",\"name\":\"Aurora Golf View Residence\",\"url\":\"https://www.aurorahills.co/developments/golf-view\",\"image\":\"https://www.aurorahills.co/assets/golf-aerial.jpg\"}}]}]}"} />
    </>
  );
}
