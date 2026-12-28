import ChatIcon from "./ChatIcon";

export default function SiteFooter() {
  return (
    <footer className="site-foot">
      {" "}
      <div className="wrap">
        {" "}
        <div className="foot-top">
          {" "}
          <img src="/assets/logo.webp" alt="Aurora Hills" width="120" height="98" />
          {" "}
          <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like to hear about your developments."}>
            <ChatIcon />
            Enquire now
          </a>
          {" "}
        </div>
        {" "}
        <div className="foot-grid">
          {" "}
          <div>
            {" "}
            <h2>
              Visit or call
            </h2>
            {" "}
            <address style={{ fontStyle: "normal" }} className="soft">
              {" "}
              19A Ajisafe Street, Ikeja GRA, Lagos
              <br />
              {" "}
              <a href="tel:+2348142069558">
                +234 814 206 9558
              </a>
              <br />
              {" "}
              <a href="mailto:hello@aurorahills.co">
                hello@aurorahills.co
              </a>
              {" "}
            </address>
            {" "}
            <div className="socials">
              {" "}
              <a href="https://www.instagram.com/aurorahillshomes" aria-label="Aurora Hills on Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {" "}
              <a href="https://x.com/Aurorahillshome" aria-label="Aurora Hills on X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.9 2H22l-6.8 7.8L23.3 22h-6.3l-4.9-6.4L6.5 22H3.4l7.3-8.3L1.3 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L7 3.7H5.1L17.8 20Z" />
                </svg>
              </a>
              {" "}
              <a href="https://www.linkedin.com/company/aurora-hills-limited/" aria-label="Aurora Hills on LinkedIn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2ZM1.2 22h3.6V7.7H1.2V22ZM8 7.7h3.4v2h.1c.5-.9 1.7-2 3.5-2 3.7 0 4.4 2.4 4.4 5.6V22h-3.6v-7.6c0-1.8 0-4.1-2.5-4.1s-2.9 2-2.9 4V22H8V7.7Z" />
                </svg>
              </a>
              {" "}
              <a href="https://web.facebook.com/profile.php?id=61574834653019" aria-label="Aurora Hills on Facebook">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
                </svg>
              </a>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <h2>
              Developments
            </h2>
            {" "}
            <ul>
              <li>
                <a href="/developments/zahra-court">
                  Aurora Zahra Court
                </a>
              </li>
              <li>
                <a href="/developments/crescent-court">
                  Aurora Crescent Court
                </a>
              </li>
              <li>
                <a href="/developments/signature-ii">
                  Aurora Signature II
                </a>
              </li>
              <li>
                <a href="/developments/belle-court">
                  Aurora Belle Court
                </a>
              </li>
              <li>
                <a href="/developments/signature-i">
                  Aurora Signature I
                </a>
              </li>
              <li>
                <a href="/developments/golf-view">
                  Aurora Golf View Residence
                </a>
              </li>
            </ul>
            {" "}
          </div>
          {" "}
          <div>
            {" "}
            <h2>
              Aurora Hills
            </h2>
            {" "}
            <ul>
              <li>
                <a href="/developments">
                  All developments
                </a>
              </li>
              <li>
                <a href="/buying">
                  Find your home
                </a>
              </li>
              <li>
                <a href="/contact">
                  Contact
                </a>
              </li>
            </ul>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="fine">
          {" "}
          <span>
            © 2026 Aurora Hills Limited
          </span>
          {" "}
          <a href="/privacy">
            Privacy notice
          </a>
          {" "}
          <button type="button" data-cc-open="">
            Cookie settings
          </button>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
