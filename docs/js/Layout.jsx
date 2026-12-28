import React from "react";
export function Opening() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="progress" id="progress" aria-hidden="true"></div>
      <div className="scroll-artwork" id="scrollArtwork" aria-hidden="true">
        <img src="assets/images/krishna-hero.webp" alt="" loading="eager" decoding="async" />
        <span className="scroll-artwork-shade"></span>
      </div>

      <div className="intro" id="intro" role="dialog" aria-label="Welcome to Aaradhya">
        <div className="intro-bloom" id="introBloom"></div>
        <div className="intro-inner">
          <div className="intro-flower-stage" aria-hidden="true">
            <video
              className="intro-lotus-animation"
              id="introLotusAnimation"
              src="assets/images/lotus-bloom-sequence.webm"
              poster="assets/images/lotus-bloom-poster.png"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
            ></video>
          </div>
          <div className="intro-word" id="introWord" aria-label="Aaradhya">
            AARADHYA
          </div>
          <p className="intro-tag" id="introTag">
            A thoughtful companion for every sacred journey.
          </p>
          <div className="intro-actions" id="introActions">
            <button className="btn btn-gold" id="introBegin" type="button">
              Begin your journey
            </button>
            <button className="intro-skip" id="introSkip" type="button">
              Skip intro
            </button>
          </div>
        </div>
      </div>

      <header className="site-header" id="header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Aaradhya home">
            <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M32 4 A28 28 0 1 1 31.99 4" stroke="#E3C98F" strokeOpacity=".4" strokeWidth="1.1" />
              <path
                d="M12 54V32a20 20 0 0 1 40 0v22"
                stroke="#C49A48"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path d="M32 9C25 17 25 24 32 30C39 24 39 17 32 9Z" fill="#E3C98F" />
              <path
                d="M32 40C24 31 16 34 14 43C22 46 28 44 32 40C36 44 42 46 50 43C48 34 40 31 32 40Z"
                stroke="#C49A48"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="M20 54H44M25 49H39" stroke="#C49A48" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="32" cy="35" r="2" fill="#E3C98F" />
            </svg>
            <span className="brand-name">Aaradhya</span>
          </a>
          <nav className="nav" id="nav" aria-label="Main">
            <a href="#home">Home</a>
            <a href="#temples">Explore Temples</a>
            <a href="#packages">Pilgrimage Packages</a>
            <a href="#how">How It Works</a>
            <a href="#about">About Aaradhya</a>
            <a href="#help">Help</a>
          </nav>
          <div className="header-tools">
            <button className="icon-btn" id="searchBtn" type="button" aria-label="Search temples">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>
            <select className="lang" aria-label="Language" title="More languages are planned">
              <option>English</option>
              <option disabled>Telugu (soon)</option>
              <option disabled>Hindi (soon)</option>
            </select>
            <a className="btn btn-gold btn-sm" href="#plan">
              Plan Your Journey
            </a>
            <button
              className="icon-btn menu-btn"
              id="menuBtn"
              type="button"
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="nav"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 8h16M4 16h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
export function Hero() {
  return (
    <>
      <section className="hero" id="home" aria-label="Introduction">
        <picture className="hero-photo-backdrop" aria-hidden="true">
          <source media="(max-width: 760px)" srcSet="assets/images/krishna-hero-mobile.webp" />
          <img src="assets/images/krishna-hero.webp" alt="" loading="eager" decoding="async" />
        </picture>
        <picture className="hero-photo-frame" aria-hidden="true">
          <source media="(max-width: 760px)" srcSet="assets/images/krishna-hero-mobile.webp" />
          <img
            className="hero-photo"
            src="assets/images/krishna-hero.webp"
            alt="Artistic portrait of Lord Krishna with ornate jewellery and golden flowers"
            fetchpriority="high"
            decoding="async"
            onLoad={(e) => {
              e.target.classList.add("ok");
              e.target.closest(".hero").classList.add("has-photo");
            }}
            onError={(e) => (e.target.closest("picture").hidden = true)}
          />
        </picture>
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="hero-scene" aria-hidden="true">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
            <defs>
              <radialGradient id="hsun">
                <stop offset="0" stopColor="#fff0c8" />
                <stop offset=".4" stopColor="#C49A48" stopOpacity=".8" />
                <stop offset="1" stopColor="#C49A48" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hfog" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#642D32" stopOpacity="0" />
                <stop offset="1" stopColor="#C49A48" stopOpacity=".35" />
              </linearGradient>
            </defs>
            <g className="layer" data-speed="-6">
              <circle className="sun-glow" cx="1000" cy="560" r="330" fill="url(#hsun)" />
            </g>
            <g className="layer" data-speed="4">
              <path
                d="M0 720 C200 640 330 700 520 650 C700 600 820 690 1000 650 C1200 610 1320 680 1440 640 V900 H0Z"
                fill="#2a1417"
                opacity=".85"
              />
            </g>
            <g className="layer" data-speed="9" id="heroTemple"></g>
            <g className="layer" data-speed="14">
              <path
                d="M0 800 C260 770 460 820 720 790 C980 760 1200 810 1440 780 V900 H0Z"
                fill="#120a0b"
              />
              <rect y="700" width="1440" height="200" fill="url(#hfog)" />
            </g>
          </svg>
        </div>
        <div className="embers" id="embers" aria-hidden="true"></div>
        <div className="float-chip chip-1" aria-hidden="true">
          <i></i>Darshan guidance
        </div>
        <div className="float-chip chip-2" aria-hidden="true">
          <i></i>Travel and stay
        </div>
        <div className="float-chip chip-3" aria-hidden="true">
          <i></i>Plan with family
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-eyebrow hero-fade">
              <span className="hero-status-dot"></span> INDIA, THROUGH A MORE THOUGHTFUL LENS
            </p>
            <div className="gold-rule hero-rule"></div>
            <h1 id="heroTitle">
              <span className="line">A journey closer</span>
              <span className="line">to what matters.</span>
            </h1>
            <p className="lead hero-fade">
              Discover sacred destinations across India and bring temple guides, travel, stays and darshan
              planning together in one calm place.
            </p>
            <div className="hero-cta hero-fade">
              <a className="btn btn-gold" href="#plan">
                Plan Your Journey
              </a>
              <a className="btn btn-line" href="#temples">
                Explore Temples
              </a>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true"></div>
      </section>
    </>
  );
}
export function About() {
  return (
    <>
      <section className="on-dark scroll-float-section" id="about">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">The Aaradhya difference</span>
            <h2>One calm place for the whole journey.</h2>
            <p>
              Instead of jumping between temple portals, maps, hotel apps and agents, Aaradhya brings the
              steps together.
            </p>
          </div>
          <div className="pillars" data-stagger>
            <div className="pillar">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="17" />
                <path d="M30 18l-4 10-10 4 4-10z" />
              </svg>
              <h3>Discover</h3>
              <p>Read clear temple guides with history, location and visiting notes.</p>
            </div>
            <div className="pillar">
              <svg viewBox="0 0 48 48">
                <path d="M8 38c8-2 6-12 14-12s6 10 14 8" />
                <circle cx="8" cy="38" r="3" />
                <circle cx="38" cy="12" r="4" />
                <path d="M38 16v6" />
              </svg>
              <h3>Plan</h3>
              <p>Turn dates, group size and preferences into a suggested route.</p>
            </div>
            <div className="pillar">
              <svg viewBox="0 0 48 48">
                <rect x="6" y="14" width="16" height="20" rx="8" />
                <rect x="26" y="14" width="16" height="20" rx="8" />
                <path d="M18 24h12" />
              </svg>
              <h3>Coordinate</h3>
              <p>See travel, stay and darshan steps side by side in one itinerary.</p>
            </div>
            <div className="pillar">
              <svg viewBox="0 0 48 48">
                <path d="M24 6l15 6v11c0 10-7 16-15 19-8-3-15-9-15-19V12z" />
                <path d="M17 24l5 5 9-10" />
              </svg>
              <h3>Travel with confidence</h3>
              <p>Know what is official, what is estimated and what still needs checking.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function HowItWorks() {
  return (
    <>
      <section className="section on-dark" id="how">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">How it works</span>
            <h2>From first inspiration to the journey itself.</h2>
          </div>
          <div className="how" id="howSteps" data-stagger>
            <div className="how-line" aria-hidden="true">
              <span id="howFill"></span>
            </div>
            <div className="step">
              <div className="step-dot">1</div>
              <div>
                <h3>Discover</h3>
                <p>Browse temples and read the guide.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-dot">2</div>
              <div>
                <h3>Plan</h3>
                <p>Choose dates, travellers and preferences.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-dot">3</div>
              <div>
                <h3>Review</h3>
                <p>Check inclusions, exclusions and the itinerary.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-dot">4</div>
              <div>
                <h3>Enquire</h3>
                <p>Save your preferences for review.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-dot">5</div>
              <div>
                <h3>Prepare</h3>
                <p>Receive a clear checklist and trip summary.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export function Trust() {
  return (
    <>
      <section className="section on-sand" id="trust">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="kicker">Trust and clarity</span>
            <h2>Clear about what we know and what we do not.</h2>
          </div>
          <div className="trust" data-stagger>
            <div className="trust-item">
              <h3>Official or partner</h3>
              <p>
                Official temple information, our editorial guidance and partner services are kept separate
                and labelled.
              </p>
            </div>
            <div className="trust-item">
              <h3>Sources and dates</h3>
              <p>
                Time-sensitive facts such as timings and rules will show a source and the date they were
                last checked.
              </p>
            </div>
            <div className="trust-item">
              <h3>Enquiry, not booking</h3>
              <p>Your enquiry is saved for review. Nothing is booked or paid for here.</p>
            </div>
            <div className="trust-item">
              <h3>Honest pricing</h3>
              <p>
                Prices show what is included, what is not and what they are based on before any payment.
              </p>
            </div>
          </div>
          <p className="disclaimer" data-reveal>
            Aaradhya is an independent planning platform. It is not affiliated with, or endorsed by, any
            temple trust unless stated. Temple names are used only to describe destinations.
          </p>
        </div>
      </section>
    </>
  );
}
export function Closing() {
  return (
    <>
      <section className="section final" id="cta">
        <div className="final-sun" aria-hidden="true"></div>
        <div className="container" data-stagger>
          <h2>Ready for your next pilgrimage?</h2>
          <p>Begin with a destination and we will help you shape the rest.</p>
          <a className="btn btn-dark" href="#plan">
            Plan Your Journey
          </a>
        </div>
      </section>
    </>
  );
}
export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid" data-stagger>
            <div>
              <a className="brand" href="#home">
                <svg
                  className="brand-mark"
                  width="38"
                  height="38"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M32 4 A28 28 0 1 1 31.99 4"
                    stroke="#E3C98F"
                    strokeOpacity=".4"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M12 54V32a20 20 0 0 1 40 0v22"
                    stroke="#C49A48"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <path d="M32 9C25 17 25 24 32 30C39 24 39 17 32 9Z" fill="#E3C98F" />
                  <path
                    d="M32 40C24 31 16 34 14 43C22 46 28 44 32 40C36 44 42 46 50 43C48 34 40 31 32 40Z"
                    stroke="#C49A48"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="M20 54H44M25 49H39" stroke="#C49A48" strokeWidth="1.7" strokeLinecap="round" />
                  <circle cx="32" cy="35" r="2" fill="#E3C98F" />
                </svg>
                <span className="brand-name">Aaradhya</span>
              </a>
              <p>Discover. Experience. Connect with Divinity.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li>
                  <a href="#temples">Temples</a>
                </li>
                <li>
                  <a href="#packages">Packages</a>
                </li>
                <li>
                  <a href="#how">How it works</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li>
                  <a href="#help">FAQ</a>
                </li>
                <li>
                  <a href="#plan">Plan a journey</a>
                </li>
                <li>
                  <a href="#trust">Trust and clarity</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>hello@aaradhya.example</li>
                <li>Demo address, not monitored</li>
                <li>Language: English (more soon)</li>
              </ul>
            </div>
          </div>
          <div className="footer-wordmark" id="footerWordmark">
            <h2 id="footerWordmarkText" aria-label="Aaradhya">
              AARADHYA
            </h2>
            <p>Discover. Experience. Connect with Divinity.</p>
          </div>
          <p className="footer-note" data-reveal>
            Aaradhya is an independent planning platform and is not affiliated with any temple trust unless
            stated. Temple timings, rules and availability change; always confirm with the official temple
            website. All prices, itineraries and package details are demo content. Temple photograph credits
            and licence details are listed in{" "}
            <a href="PHOTO_CREDITS.md" target="_blank" rel="noopener">
              PHOTO_CREDITS.md
            </a>
            .
          </p>
        </div>
      </footer>

      <div className="fab" id="fab">
        <a className="btn btn-gold btn-sm" href="#plan">
          Plan Your Journey
        </a>
        <button className="to-top" id="toTop" type="button" aria-label="Back to top">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 15l6-6 6 6" />
          </svg>
        </button>
      </div>
    </>
  );
}
