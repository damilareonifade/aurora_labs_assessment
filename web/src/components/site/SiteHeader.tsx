import ChatIcon from "./ChatIcon";

export default function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-head">
      {" "}
      <div className="wrap">
        {" "}
        <a className="brand" href="/" aria-label="Aurora Hills, home">
          {" "}
          <img src="/assets/logo.webp" alt="" width="120" height="98" />
          {" "}
          <span>
            AURORA HILLS
          </span>
          {" "}
        </a>
        {" "}
        <button className="menu-btn" type="button" aria-expanded="false" aria-controls="nav">
          Menu
        </button>
        {" "}
        <nav className="nav" id="nav" aria-label="Primary">
          {" "}
          <a href="/developments" aria-current={current === "/developments" ? "page" : undefined}>
            Developments
          </a>
          <a href="/buying" aria-current={current === "/buying" ? "page" : undefined}>
            Find your home
          </a>
          <a href="/contact" aria-current={current === "/contact" ? "page" : undefined}>
            Contact
          </a>
          {" "}
          <a className="btn" href="#chat" data-chat={"Hello Aurora Hills, I'd like to hear about your developments."}>
            <ChatIcon />
            Chat with us
          </a>
          {" "}
        </nav>
        {" "}
      </div>
      {" "}
    </header>
  );
}
