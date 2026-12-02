import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import Icon from "../components/Icon";
import AdBanner from "../components/AdBanner";
import InterstitialAd from "../components/InterstitialAd";
import { formatMoney } from "../utils/money";
import heroMall from "../assets/images/hero-mall.png";
import homeDevices from "../assets/images/home-devices.png";
import storeCheckout from "../assets/images/store-checkout.png";
import cardPortrait from "../assets/images/card-portrait.png";

const FEATURES = [
  {
    icon: "send",
    title: "Send",
    text: "Send money to anyone with just their mobile number.",
  },
  {
    icon: "bill",
    title: "Pay bills",
    text: "Settle electricity, water, telecom and more.",
  },
  {
    icon: "plus",
    title: "Cash in",
    text: "Top up your wallet so your balance is ready.",
  },
  {
    icon: "check",
    title: "Receipts",
    text: "Every transaction comes with a receipt.",
  },
];

const STEPS = [
  {
    title: "Create your wallet",
    text: "Sign up with your mobile number and set a 4-digit PIN. It takes about a minute.",
  },
  {
    title: "Add cash",
    text: "Top up your wallet so your money is ready when you need it.",
  },
  {
    title: "Send or pay",
    text: "Send money to a friend or pay a bill. Your PIN confirms every payment.",
  },
];

export default function Landing() {
  return (
    <div className="landing-page">
      <header className="site-header">
        <div className="site-header-in">
          <Logo />
          <nav className="site-nav" aria-label="Page sections">
            <a href="#features">Features</a>
            <a href="#devices">On any screen</a>
            <a href="#guide">How to start</a>
          </nav>
          <div className="site-actions">
            <Link to="/login" className="btn btn-ghost">
              Log in
            </Link>
            <Link to="/register" className="btn btn-primary">
              Create wallet
            </Link>
          </div>
        </div>
      </header>

      <div className="landing">
        <main>
          <section className="hero">
            <div className="hero-copy">
              <h1>Your money, ready when you are.</h1>
              <p className="lead">
                Send money to friends, pay your bills and add cash in a few
                taps. Make your next payment before lunch.
              </p>
              <div className="landing-cta">
                <Link to="/register" className="btn btn-primary">
                  Create your wallet
                </Link>
                <Link to="/login" className="btn btn-ghost">
                  I already have one
                </Link>
              </div>
              <p className="hero-note">Setup takes about a minute.</p>
            </div>
            <div className="hero-photo">
              <img
                className="photo"
                src={heroMall}
                width="1400"
                height="691"
                alt="A shopper pays at a counter using the PayWallet app on her phone."
              />
              <div className="balance-card" aria-hidden="true">
                <p className="balance-label">Wallet balance (sample)</p>
                <p className="balance-amount">{formatMoney("12480.50")}</p>
              </div>
              <div className="hero-toast" aria-hidden="true">
                <span className="tick">
                  <Icon name="check" size={18} />
                </span>
                <span>Sent {formatMoney("500")} (sample)</span>
              </div>
            </div>
          </section>

          <div className="landing-ad">
            <AdBanner slot="landing-banner" variant="banner" rotateMs={8000} />
          </div>

          <section
            className="land-section"
            id="features"
            aria-labelledby="features-title"
          >
            <div className="land-head">
              <h2 id="features-title">Meet your new everyday wallet</h2>
              <p>One wallet for the payments you make every week.</p>
            </div>
            <div className="features">
              {FEATURES.map((f) => (
                <article key={f.title} className="feature">
                  <span className="feature-icon">
                    <Icon name={f.icon} size={28} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            className="land-section split"
            id="devices"
            aria-labelledby="devices-title"
          >
            <div className="split-media">
              <img
                className="photo"
                src={homeDevices}
                width="1376"
                height="768"
                loading="lazy"
                alt="Two people at home using PayWallet, one on a laptop and one on a phone."
              />
            </div>
            <div className="split-copy">
              <h2 id="devices-title">On your phone or your laptop</h2>
              <p>
                Open PayWallet in any browser. It is the same wallet on every
                screen, so you can check in from wherever you are.
              </p>
              <ul className="checks">
                <li>See your balance and recent activity</li>
                <li>Send money, cash in and pay bills</li>
                <li>Hide your balance with one tap</li>
              </ul>
            </div>
          </section>

          <section
            className="land-section split flip"
            id="guide"
            aria-labelledby="guide-title"
          >
            <div className="split-media">
              <img
                className="photo"
                src={storeCheckout}
                width="1376"
                height="768"
                loading="lazy"
                alt="A customer holds up her phone to pay at a shop counter."
              />
            </div>
            <div className="split-copy">
              <h2 id="guide-title">Ready to pay in three steps</h2>
              <ol className="steps">
                {STEPS.map((s) => (
                  <li key={s.title} className="step">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
              <Link to="/register" className="btn btn-primary">
                Create your wallet
              </Link>
            </div>
          </section>

          <section className="cta-band">
            <div className="cta-copy">
              <h2>Your first payment is a minute away.</h2>
              <p>Create your wallet now and see how simple paying can be.</p>
              <Link to="/register" className="btn btn-primary">
                Create your wallet
              </Link>
            </div>
            <div className="cta-photo">
              <img
                className="photo"
                src={cardPortrait}
                width="800"
                height="1071"
                loading="lazy"
                alt="A woman in a black blazer holds up a PayWallet card."
              />
            </div>
          </section>
        </main>
      </div>

      <footer className="site-footer">
        <div className="site-footer-in">
          <div className="footer-brand">
            <Logo />
            <p>Send money, pay bills and add cash from one wallet.</p>
          </div>
          <div className="footer-col">
            <h3>Get started</h3>
            <Link to="/register">Create your wallet</Link>
            <Link to="/login">Log in</Link>
          </div>
          <div className="footer-col">
            <h3>Explore</h3>
            <a href="#features">Features</a>
            <a href="#devices">On any screen</a>
            <a href="#guide">How to start</a>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} PayWallet</p>
        </div>
      </footer>
      <InterstitialAd />
    </div>
  );
}
