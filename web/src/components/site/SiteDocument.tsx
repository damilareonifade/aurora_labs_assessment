import Script from "next/script";

import ChatPopup from "./ChatPopup";
import CookieBanner from "./CookieBanner";
import "../../app/(site)/styles/global.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Marcellus&family=Schibsted+Grotesk:wght@400;500;600&display=swap";

/** The <html> shell of the public site, shared by its layout and the 404 page. */
export default function SiteDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <CookieBanner />
        <ChatPopup />
        <Script src="/site/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
