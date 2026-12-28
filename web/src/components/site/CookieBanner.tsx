export default function CookieBanner() {
  return (
    <section className="cc" id="cc" aria-label="Cookie choice" hidden>
      {" "}
      <p>
        We use cookies from Google and Meta to measure visits and how our ads perform. They stay off unless you accept.
        {" "}
        <a href="/privacy">
          Privacy notice
        </a>
      </p>
      {" "}
      <div className="cc-act">
        {" "}
        <button className="btn line" type="button" data-cc="granted">
          Accept
        </button>
        {" "}
        <button className="btn line" type="button" data-cc="denied">
          Decline
        </button>
        {" "}
      </div>
      {" "}
    </section>
  );
}
