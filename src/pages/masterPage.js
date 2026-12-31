<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FunWithBenefits — 21+ Community</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #0c0913;
      --bg-elev: #151020;
      --surface: #181325;
      --surface-2: #201931;
      --border: rgba(255, 255, 255, 0.11);
      --text: #f7f5fb;
      --muted: #c6bfd6;
      --cream: #f4ead7;
      --cream-ink: #17121f;
      --lavender: #ebe4f6;
      --berry: #c93b6b;
      --emerald: #2b7a58;
      --gold: #eab963;
      --purple: #8b5cf6;
      --coral: #d86f49;
      --blue: #3b82f6;
      --radius: 18px;
      --max: 1180px;
      --font-serif: "Cormorant Garamond", Georgia, serif;
      --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
    }

    *, *::before, *::after { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      min-height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    .fwb-shell {
      position: relative;
      width: 100%;
      min-height: 100vh;
      background:
        radial-gradient(ellipse 65% 42% at 12% 4%, rgba(139, 92, 246, 0.24), transparent 65%),
        radial-gradient(ellipse 55% 38% at 92% 8%, rgba(201, 59, 107, 0.22), transparent 62%),
        radial-gradient(ellipse 50% 35% at 75% 18%, rgba(43, 122, 88, 0.16), transparent 65%),
        var(--bg);
    }

    .fwb-ribbon {
      position: absolute;
      top: -120px;
      right: -140px;
      width: 680px;
      height: 520px;
      pointer-events: none;
      opacity: 0.42;
      filter: blur(28px);
      background: conic-gradient(from 140deg, #c93b6b, #eab963, #2b7a58, #3b82f6, #8b5cf6, #c93b6b);
      border-radius: 46% 54% 62% 38% / 41% 57% 43% 59%;
      z-index: 0;
    }

    .container {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: var(--max);
      margin: 0 auto;
      padding: 0 24px;
    }

    /* Header */
    header.fwb-header {
      position: sticky;
      top: 0;
      z-index: 50;
      backdrop-filter: blur(14px);
      background: rgba(12, 9, 19, 0.84);
      border-bottom: 1px solid var(--border);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-height: 74px;
      max-width: var(--max);
      margin: 0 auto;
      padding: 10px 24px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text);
      font-family: var(--font-serif);
      font-size: 1.55rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      cursor: pointer;
      border: 0;
      background: none;
      padding: 0;
    }

    .brand-mark {
      width: 34px;
      height: 34px;
      border-radius: 999px;
      background: conic-gradient(from 120deg, #c93b6b, #eab963, #2b7a58, #3b82f6, #8b5cf6, #c93b6b);
      display: grid;
      place-items: center;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.18);
    }

    .brand-mark::after {
      content: "";
      width: 14px;
      height: 14px;
      border-radius: 999px;
      background: var(--bg);
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .nav-btn {
      background: transparent;
      border: 1px solid transparent;
      color: var(--muted);
      font-family: var(--font-sans);
      font-size: 0.9rem;
      font-weight: 500;
      padding: 8px 13px;
      border-radius: 999px;
      cursor: pointer;
      transition: 0.18s ease;
    }

    .nav-btn:hover, .nav-btn.active {
      color: var(--text);
      background: rgba(255, 255, 255, 0.08);
      border-color: var(--border);
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border-radius: 999px;
      padding: 11px 20px;
      font-family: var(--font-sans);
      font-size: 0.92rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid transparent;
      transition: transform 0.15s ease, filter 0.15s ease, background 0.15s ease;
    }

    .btn:hover { transform: translateY(-1px); filter: brightness(1.06); }
    .btn-sm { padding: 8px 16px; font-size: 0.86rem; }
    .btn-gold { background: var(--gold); color: #16111e; }
    .btn-berry { background: var(--berry); color: #fff; }
    .btn-emerald { background: var(--emerald); color: #fff; }
    .btn-coral { background: var(--coral); color: #fff; }
    .btn-purple { background: var(--purple); color: #fff; }
    .btn-ghost { background: rgba(255,255,255,0.06); color: var(--text); border-color: var(--border); }

    .burger {
      display: none;
      background: rgba(255,255,255,0.07);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 10px;
      padding: 8px 12px;
      font-size: 1rem;
      cursor: pointer;
    }

    /* Typography */
    .eyebrow {
      font-size: 0.75rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--muted);
      font-weight: 600;
      margin: 0 0 12px;
    }

    h1, h2, h3 {
      font-family: var(--font-serif);
      font-weight: 600;
      line-height: 1.04;
      margin: 0;
      letter-spacing: -0.015em;
    }

    h1 { font-size: clamp(2.5rem, 5.2vw, 4.35rem); }
    h2 { font-size: clamp(1.9rem, 3.4vw, 2.8rem); }
    h3 { font-size: 1.38rem; }

    .gold-italic { font-style: italic; color: var(--gold); }
    .lead { color: var(--muted); font-size: 1.05rem; max-width: 58ch; }
    .caption { font-size: 0.78rem; color: rgba(255,255,255,0.62); margin-top: 8px; }

    /* Views */
    .view { display: none; padding: 44px 0 72px; }
    .view.active { display: block; animation: fadeIn 0.24s ease; }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Hero */
    .hero {
      display: grid;
      grid-template-columns: 1.08fr 0.92fr;
      gap: 36px;
      align-items: center;
      padding: 12px 0 36px;
    }

    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }

    .media-frame {
      position: relative;
      border-radius: 22px;
      overflow: hidden;
      border: 1px solid var(--border);
      background: var(--surface);
      aspect-ratio: 16 / 11;
    }

    .media-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .sticky-note {
      position: absolute;
      left: 18px;
      bottom: 18px;
      max-width: 280px;
      background: var(--cream);
      color: var(--cream-ink);
      border-radius: 12px;
      padding: 12px 14px;
      font-size: 0.84rem;
      line-height: 1.4;
      box-shadow: 0 14px 32px rgba(0,0,0,0.45);
    }

    .badge-overlay {
      position: absolute;
      left: 18px;
      top: 18px;
      background: rgba(12, 9, 19, 0.88);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 14px;
      font-size: 0.84rem;
    }

    /* Ticker */
    .ticker {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px 28px;
      padding: 18px 16px;
      margin: 12px 0 54px;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      font-size: 0.78rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--muted);
    }

    /* Grids & Cards */
    .section-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }

    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }

    .card {
      position: relative;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;
      padding: 22px;
    }

    .card.flush { padding: 0; }
    .card-body { padding: 20px; }
    .card img { width: 100%; height: 185px; object-fit: cover; display: block; }

    .accent-top::before {
      content: "";
      position: absolute;
      inset: 0 0 auto 0;
      height: 4px;
      background: var(--accent, var(--purple));
    }

    .rainbow-top::before {
      content: "";
      position: absolute;
      inset: 0 0 auto 0;
      height: 3px;
      background: linear-gradient(90deg, var(--berry), var(--gold), var(--emerald), var(--blue), var(--purple));
    }

    .link-arrow {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 14px;
      color: var(--gold);
      font-weight: 600;
      font-size: 0.9rem;
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
    }

    /* Callout Banners */
    .banner-lavender {
      margin: 54px 0;
      border-radius: 24px;
      background: linear-gradient(110deg, var(--lavender) 0%, var(--cream) 100%);
      color: var(--cream-ink);
      padding: 36px 38px;
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 28px;
      align-items: center;
    }

    .banner-lavender .eyebrow { color: rgba(23, 18, 31, 0.72); }
    .banner-lavender p { color: rgba(23, 18, 31, 0.85); margin: 0 0 12px; }

    .banner-dark {
      margin-top: 32px;
      border-radius: 20px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      padding: 22px 26px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      flex-wrap: wrap;
    }

    /* Steps */
    .steps { display: grid; gap: 14px; }
    .step {
      display: grid;
      grid-template-columns: 44px 1fr;
      gap: 14px;
      align-items: start;
      padding: 16px 18px;
      border-radius: 16px;
      background: var(--surface);
      border: 1px solid var(--border);
    }
    .step-num { color: var(--gold); font-weight: 700; font-size: 0.95rem; }

    /* Featured Event Card */
    .featured-event {
      margin: 28px 0 18px;
      border-radius: 24px;
      background: var(--cream);
      color: var(--cream-ink);
      padding: 28px;
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 28px;
      align-items: center;
    }

    .poster-box {
      border-radius: 18px;
      background: #1b1124;
      color: #fff;
      padding: 28px;
      min-height: 290px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid rgba(234, 185, 99, 0.35);
    }

    .pill-tag {
      display: inline-block;
      background: var(--gold);
      color: #17121f;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      padding: 5px 10px;
      border-radius: 999px;
      margin-bottom: 12px;
    }

    .gradient-card {
      border-radius: 22px;
      min-height: 230px;
      padding: 28px;
      display: flex;
      align-items: flex-end;
      border: 1px solid var(--border);
      background: linear-gradient(135deg, #27379e 0%, #5b2c91 52%, #9e2a63 100%);
    }

    /* Filter Chips */
    .filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    .chip {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--muted);
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 0.84rem;
      cursor: pointer;
    }
    .chip.active { background: var(--gold); color: #16111e; border-color: var(--gold); font-weight: 600; }

    /* Form */
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
    .field label { font-size: 0.82rem; color: var(--muted); font-weight: 500; }
    .field input, .field select, .field textarea {
      width: 100%;
      background: var(--bg-elev);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 14px;
      font-family: var(--font-sans);
      font-size: 0.92rem;
    }
    .field textarea { min-height: 120px; resize: vertical; }

    .privacy-note {
      margin-top: 18px;
      background: rgba(255,255,255,0.05);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px 16px;
      font-size: 0.86rem;
      color: var(--muted);
    }

    .toast {
      margin-top: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      background: rgba(43, 122, 88, 0.22);
      border: 1px solid rgba(43, 122, 88, 0.55);
      color: #d9f7ea;
      font-size: 0.88rem;
      display: none;
    }

    /* Footer */
    footer.fwb-footer {
      border-top: 1px solid var(--border);
      padding: 24px 0;
      color: var(--muted);
      font-size: 0.85rem;
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 14px;
    }

    .footer-links { display: flex; gap: 18px; }
    .footer-links button {
      background: none; border: 0; color: var(--muted); cursor: pointer; padding: 0; font-size: 0.85rem;
    }
    .footer-links button:hover { color: var(--text); }

    @media (max-width: 960px) {
      .hero, .banner-lavender, .featured-event, .grid-3, .grid-4 { grid-template-columns: 1fr; }
      .nav-links { display: none; }
      .nav-links.open {
        display: flex;
        position: absolute;
        top: 74px;
        left: 0;
        right: 0;
        flex-direction: column;
        align-items: stretch;
        background: var(--bg);
        padding: 16px 24px 22px;
        border-bottom: 1px solid var(--border);
      }
      .burger { display: inline-flex; }
    }

    @media (max-width: 640px) {
      .grid-2, .form-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="fwb-shell" id="fwbRoot">
    <div class="fwb-ribbon" aria-hidden="true"></div>

    <header class="fwb-header">
      <div class="nav-inner">
        <button class="brand" data-nav="home" type="button">
          <span class="brand-mark" aria-hidden="true"></span>
          <span>FunWithBenefits</span>
        </button>

        <button class="burger" id="burgerBtn" type="button" aria-label="Toggle navigation">Menu</button>

        <nav class="nav-links" id="navLinks" aria-label="Primary">
          <button class="nav-btn active" data-nav="home" type="button">Home</button>
          <button class="nav-btn" data-nav="events" type="button">Events</button>
          <button class="nav-btn" data-nav="resources" type="button">Resources</button>
          <button class="nav-btn" data-nav="about" type="button">About</button>
          <button class="nav-btn" data-nav="contact" type="button">Contact</button>
          <button class="btn btn-sm btn-gold" data-nav="contact" data-topic="Membership" type="button">Apply</button>
        </nav>
      </div>
    </header>

    <main class="container">
      <!-- HOME -->
      <section class="view active" id="view-home">
        <div class="hero">
          <div>
            <p class="eyebrow">A 21+ Community for Curious Grown-Ups</p>
            <h1>Radical Inclusion. Genuine Connection. <span class="gold-italic">Unapologetic Fun.</span></h1>
            <p class="lead">Explore connection, kink, creativity, learning, and community—with clear consent, mutual respect, and considerably better conversation than your group chat.</p>
            <div class="cta-row">
              <button class="btn btn-berry" data-nav="about" type="button">See How Membership Works</button>
              <button class="btn btn-emerald" data-nav="events" type="button">Peek at the Calendar</button>
            </div>
          </div>
          <div>
            <div class="media-frame">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80" alt="Friends watching sunset together" />
              <div class="sticky-note">
                <strong>Come as you are.</strong><br />
                Watch a while. Ask questions. Jump in—or don't. There is no pop quiz.
              </div>
            </div>
            <div class="caption">Stock photo used for illustration. The folks pictured are models.</div>
          </div>
        </div>

        <div class="ticker">
          <span>Inclusive</span><span>·</span>
          <span>Authentic</span><span>·</span>
          <span>Connected</span><span>·</span>
          <span>Playful</span><span>·</span>
          <span>Respectful</span>
        </div>

        <div class="section-head">
          <div>
            <p class="eyebrow">Find Your Way In</p>
            <h2>Different Paths. Shared Adventures. Real Belonging.</h2>
          </div>
          <p class="lead" style="margin:0; max-width:42ch;">Come for a conversation, a class, a gathering, or the oddly specific thing you did not know you would enjoy.</p>
        </div>

        <div class="grid-3">
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80" alt="Warm evening lighting at an event" />
            <div class="card-body">
              <h3>Events</h3>
              <p class="lead" style="font-size:0.94rem;">Thoughtful gatherings, shared adventures, good company, and plans that beat reorganizing the sock drawer.</p>
              <button class="link-arrow" data-nav="events" type="button">Browse events →</button>
            </div>
          </article>
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80" alt="Learning and guides" />
            <div class="card-body">
              <h3>Learn</h3>
              <p class="lead" style="font-size:0.94rem;">Classes, demos, and questions you cannot easily ask at brunch. Beginner brains welcome.</p>
              <button class="link-arrow" data-nav="resources" type="button">Explore resources →</button>
            </div>
          </article>
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80" alt="Community connection" />
            <div class="card-body">
              <h3>Connect</h3>
              <p class="lead" style="font-size:0.94rem;">Questions, ideas, or just curious where to begin? We'd love to hear from you.</p>
              <button class="link-arrow" data-nav="contact" type="button">Get in touch →</button>
            </div>
          </article>
        </div>

        <div class="banner-lavender">
          <div>
            <p class="eyebrow">Our Shared Standard</p>
            <h2>Serious About Consent. Enthusiastic About Shenanigans.</h2>
          </div>
          <div>
            <p><strong>Every Identity Is Welcome. Participation Is Optional. Respect Is Essential.</strong></p>
            <p>Consent is the foundation—not a formality. Clear boundaries make more room for trust, connection, and fun.</p>
            <button class="link-arrow" style="color:var(--cream-ink);" data-nav="about" type="button">Read the Community Standards →</button>
          </div>
        </div>

        <div class="hero" style="padding-bottom:0;">
          <div>
            <p class="eyebrow">Membership</p>
            <h2>Find your way in.</h2>
            <p class="lead">See what membership includes, how the application works, and whether these feel like your kind of wonderfully specific people.</p>
            <div class="cta-row">
              <button class="btn btn-purple" data-nav="contact" data-topic="Membership" type="button">Show Me Membership</button>
            </div>
          </div>
          <div class="steps">
            <div class="step">
              <span class="step-num">01</span>
              <div><strong>Get the lay of the land</strong><br /><span class="lead" style="font-size:0.9rem;">Start with the standards, expectations, and what we are actually about.</span></div>
            </div>
            <div class="step">
              <span class="step-num">02</span>
              <div><strong>Apply when our standards fit yours</strong><br /><span class="lead" style="font-size:0.9rem;">We review every application to help protect a consent-centered community.</span></div>
            </div>
            <div class="step">
              <span class="step-num">03</span>
              <div><strong>Choose your own adventure</strong><br /><span class="lead" style="font-size:0.9rem;">Show up, hang back, learn, socialize, or head home early. You are still doing it right.</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- EVENTS -->
      <section class="view" id="view-events">
        <div class="hero">
          <div>
            <p class="eyebrow">Events · 21+</p>
            <h1>Plans worth leaving the house <span class="gold-italic">for.</span></h1>
            <p class="lead">Classes, conversations, socials, and delightfully specific gatherings for curious grown-ups.</p>
            <div class="cta-row">
              <button class="btn btn-gold" data-nav="contact" data-topic="Events" type="button">Get event updates</button>
              <button class="btn btn-purple" data-nav="about" type="button">How events work</button>
            </div>
          </div>
          <div>
            <div class="media-frame" style="background:linear-gradient(135deg,#1d142c,#3b1844);display:grid;place-items:center;">
              <div style="transform:rotate(-6deg);background:var(--gold);color:#17121f;padding:14px 24px;border-radius:12px;font-weight:800;letter-spacing:0.14em;box-shadow:0 18px 40px rgba(0,0,0,0.45);">ADMIT CURIOSITY</div>
            </div>
          </div>
        </div>

        <div class="section-head">
          <div>
            <p class="eyebrow">Community Calendar</p>
            <h2>Pick what fits today.</h2>
          </div>
          <p class="lead" style="margin:0;max-width:42ch;">Show up to learn, meet people, try something new, or simply see what the room feels like. Participation is always optional.</p>
        </div>

        <div class="featured-event">
          <div class="poster-box">
            <div>
              <span class="pill-tag">FunWithBenefits</span>
              <h3 style="color:#fff;font-size:2rem;">Keep Your Halo.<br />I'm Keeping the Fire.</h3>
            </div>
            <div style="font-size:0.88rem;color:rgba(255,255,255,0.82);">
              Saturday, January 16, 2027 · 8 PM<br />Rise &amp; Shine Cabaret Café · Parkland, WA
            </div>
          </div>
          <div>
            <p class="eyebrow" style="color:rgba(23,18,31,0.65);">Featured Event</p>
            <h2>Keep Your Halo. I'm Keeping the Fire.</h2>
            <p style="color:rgba(23,18,31,0.84);">This year, resolve to disappoint the right people. Saturday, January 16, 2027 · 8 PM · Rise &amp; Shine Cabaret Café · Parkland, WA. Featuring Lion Gypsy Fire Experience, catered late dinner, full bar, aerial cabaret, roaming magic, interactive games, and karaoke.</p>
            <div class="cta-row">
              <button class="btn btn-emerald" data-nav="contact" data-topic="Events" type="button">Suggest an event</button>
            </div>
          </div>
        </div>

        <h2 style="margin:44px 0 18px;">More ways to spend time together.</h2>
        <div class="grid-4">
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80" alt="First Thursday Flirt" />
            <div class="card-body"><h3>First Thursday Flirt</h3><p class="lead" style="font-size:0.88rem;">Our monthly lifestyle meet &amp; greet. Tiny sips, a little mischief, and new connections.</p></div>
          </article>
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" alt="Down to Float" />
            <div class="card-body"><h3>Down to Float</h3><p class="lead" style="font-size:0.88rem;">Time on the river, good company, and an excuse to take the scenic route.</p></div>
          </article>
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" alt="Sandy Cheeks Social" />
            <div class="card-body"><h3>Sandy Cheeks Social</h3><p class="lead" style="font-size:0.88rem;">A clothing-optional day at Collins Beach, with respect for everyone's comfort.</p></div>
          </article>
          <article class="card flush">
            <img src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80" alt="Camp Conduct Unbecoming" />
            <div class="card-body"><h3>Camp Conduct Unbecoming</h3><p class="lead" style="font-size:0.88rem;">Campfires, fresh air, shared adventures, and time to unwind with friends.</p></div>
          </article>
        </div>

        <div class="grid-3" style="margin-top:20px;">
          <div class="card accent-top" style="--accent:var(--purple);"><h3>Gather</h3><p class="lead" style="font-size:0.9rem;">Thoughtful socials, warm welcomes, and conversations better than shouting over a sticky bar.</p></div>
          <div class="card accent-top" style="--accent:var(--blue);"><h3>Learn</h3><p class="lead" style="font-size:0.9rem;">Classes, demos, and questions you cannot easily ask at brunch. Beginner brains welcome.</p></div>
          <div class="card accent-top" style="--accent:var(--gold);"><h3>Explore</h3><p class="lead" style="font-size:0.9rem;">Creative play, shared adventures, and enough structure to make trying something new feel possible.</p></div>
        </div>

        <div class="banner-dark">
          <div><strong>Know before you go.</strong><br /><span class="lead" style="font-size:0.9rem;">Every event follows our Community Standards. Participation is always optional. Respect is non-negotiable.</span></div>
          <button class="btn btn-coral" data-nav="about" type="button">Read the standards</button>
        </div>
      </section>

      <!-- RESOURCES -->
      <section class="view" id="view-resources">
        <div class="hero">
          <div>
            <p class="eyebrow">Resources</p>
            <h1>Useful things for <span class="gold-italic">curious people.</span></h1>
            <p class="lead">Plain-language guides, trusted links, and thoughtful answers for exploring connection, kink, consent, and community with care.</p>
            <div class="cta-row">
              <button class="btn btn-emerald" type="button" onclick="document.getElementById('guideGrid').scrollIntoView({behavior:'smooth'})">Browse resources</button>
              <button class="btn btn-berry" type="button" onclick="setGuideFilter('basics')">Start with the basics</button>
            </div>
          </div>
          <div class="gradient-card">
            <div><h3 style="color:#fff;font-size:1.85rem;">The useful kind of homework.<br />No pop quiz.</h3></div>
          </div>
        </div>

        <div class="section-head">
          <div>
            <p class="eyebrow">Start Here</p>
            <h2>Learn at your own pace.</h2>
          </div>
          <p class="lead" style="margin:0;max-width:42ch;">Read one guide or fall into a six-tab research spiral. Both are valid learning styles.</p>
        </div>

        <div class="featured-event" style="margin-top:0;">
          <div style="grid-column:1 / -1;">
            <span class="pill-tag">Featured Guide</span>
            <h2>Consent &amp; communication</h2>
            <p style="color:rgba(23,18,31,0.84);max-width:66ch;">Practical guidance for clear, ongoing, freely given agreement—and for responding with care when the answer is no, not now, or I changed my mind.</p>
            <button class="link-arrow" style="color:var(--cream-ink);" data-nav="contact" data-topic="Accessibility" type="button">Open the guide →</button>
          </div>
        </div>

        <div class="filters" id="guideFilters">
          <button class="chip active" data-filter="all" type="button">All guides</button>
          <button class="chip" data-filter="basics" type="button">Basics</button>
          <button class="chip" data-filter="care" type="button">Care &amp; Standards</button>
        </div>

        <div class="grid-3" id="guideGrid">
          <article class="card accent-top" style="--accent:var(--berry);" data-cat="basics">
            <h3>New to kink</h3>
            <p class="lead" style="font-size:0.92rem;">Foundations, terminology, and ways to explore without rushing or pretending you already know everything.</p>
            <button class="link-arrow" data-nav="contact" type="button">Open guide →</button>
          </article>
          <article class="card accent-top" style="--accent:var(--emerald);" data-cat="care">
            <h3>Community care</h3>
            <p class="lead" style="font-size:0.92rem;">How we look after ourselves, one another, and the spaces we share.</p>
            <button class="link-arrow" data-nav="contact" type="button">Open guide →</button>
          </article>
          <article class="card accent-top" style="--accent:var(--gold);" data-cat="care">
            <h3>Community Standards</h3>
            <p class="lead" style="font-size:0.92rem;">What we expect from everyone who participates—clearly stated and easy to find.</p>
            <button class="link-arrow" data-nav="about" type="button">Read the standards →</button>
          </article>
        </div>

        <div class="grid-2" style="margin-top:20px;">
          <article class="card accent-top" style="--accent:var(--blue);">
            <h3>Aftercare &amp; support</h3>
            <p class="lead" style="font-size:0.92rem;">Ideas for emotional and physical care before, during, and after an experience, plus trusted support options.</p>
            <button class="link-arrow" data-nav="contact" type="button">Open guide →</button>
          </article>
          <article class="card accent-top" style="--accent:var(--purple);">
            <h3>Glossary</h3>
            <p class="lead" style="font-size:0.92rem;">Helpful language, minus the gatekeeping.</p>
            <button class="link-arrow" data-nav="contact" type="button">Open glossary →</button>
          </article>
        </div>

        <div class="banner-dark">
          <div><strong>Know something genuinely useful?</strong><br /><span class="lead" style="font-size:0.9rem;">Send it our way. We review every suggestion before publishing.</span></div>
          <button class="btn btn-gold" data-nav="contact" type="button">Suggest a resource</button>
        </div>
      </section>

      <!-- ABOUT -->
      <section class="view" id="view-about">
        <div class="hero">
          <div>
            <p class="eyebrow">About FunWithBenefits</p>
            <h1>Radical Inclusion. Genuine Connection. <span class="gold-italic">Unapologetic Fun.</span></h1>
            <p class="lead">A 21+ community for curious grown-ups exploring connection, kink, creativity, learning, and community—with clear consent, mutual respect, and room to be exactly where you are.</p>
            <div class="cta-row">
              <button class="btn btn-coral" data-nav="contact" data-topic="Membership" type="button">See how membership works</button>
              <button class="btn btn-emerald" data-nav="events" type="button">Read our standards</button>
            </div>
          </div>
          <div>
            <div class="media-frame">
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80" alt="Group hands together in community" />
              <div class="badge-overlay"><strong>You belong here.</strong><br /><span style="color:var(--muted);font-size:0.78rem;">No extrovert résumé required.</span></div>
            </div>
            <div class="caption">Stock photo used for illustration. The folks pictured are models.</div>
          </div>
        </div>

        <div class="card rainbow-top" style="padding:32px;margin-bottom:24px;">
          <p class="eyebrow">Why This Exists</p>
          <h2>Connection without the awkward corporate vibe.</h2>
          <p class="lead" style="margin-top:12px;">Finding your people as an adult should not require perfect timing, an extrovert résumé, or pretending small talk is your favorite hobby. FunWithBenefits creates thoughtfully hosted ways to learn, gather, and connect.</p>
        </div>

        <div class="grid-3">
          <div class="card accent-top" style="--accent:var(--berry);"><h3>Inclusive by design</h3><p class="lead" style="font-size:0.9rem;">Different identities, bodies, backgrounds, abilities, orientations, relationship structures, and experience levels belong here.</p></div>
          <div class="card accent-top" style="--accent:var(--blue);"><h3>Connection over performance</h3><p class="lead" style="font-size:0.9rem;">You do not need to be the loudest, coolest, or most experienced person in the room.</p></div>
          <div class="card accent-top" style="--accent:var(--emerald);"><h3>Consent at the center</h3><p class="lead" style="font-size:0.9rem;">Participation is always optional. Respect is non-negotiable.</p></div>
          <div class="card accent-top" style="--accent:var(--gold);"><h3>Curiosity in action</h3><p class="lead" style="font-size:0.9rem;">Questions, learning, and thoughtful exploration are part of the culture.</p></div>
          <div class="card accent-top" style="--accent:var(--purple);"><h3>Joy is welcome</h3><p class="lead" style="font-size:0.9rem;">Color, play, and a little delightful weirdness belong here too.</p></div>
          <div class="card accent-top" style="--accent:var(--coral);"><h3>Intentional membership</h3><p class="lead" style="font-size:0.9rem;">We review every application to help protect a consent-centered community.</p></div>
        </div>

        <div class="grid-2" style="margin-top:24px;">
          <div class="card accent-top" style="--accent:var(--emerald);">
            <p class="eyebrow">What We Are</p>
            <h3>A place to find your way in.</h3>
            <ul style="color:var(--muted);padding-left:18px;margin:12px 0 0;">
              <li>Adult, consent-centered, and welcoming</li>
              <li>Built for learning, gathering, and genuine connection</li>
              <li>Flexible about how much—or how little—you participate</li>
            </ul>
          </div>
          <div class="card accent-top" style="--accent:var(--berry);">
            <p class="eyebrow">What We Are Not</p>
            <h3>A performance or a free-for-all.</h3>
            <ul style="color:var(--muted);padding-left:18px;margin:12px 0 0;">
              <li>No pressure to participate or disclose</li>
              <li>No hierarchy based on experience or popularity</li>
              <li>No exceptions to consent, privacy, or respect</li>
            </ul>
          </div>
        </div>

        <div class="banner-dark">
          <div><strong>Different Paths. Shared Adventures. Real Belonging.</strong><br /><span class="lead" style="font-size:0.9rem;">Come curious. Stay because the people remember your name—and your boundaries.</span></div>
          <button class="btn btn-purple" data-nav="contact" data-topic="Membership" type="button">Find your way in</button>
        </div>
      </section>

      <!-- CONTACT -->
      <section class="view" id="view-contact">
        <div class="hero">
          <div>
            <p class="eyebrow">Contact</p>
            <h1>Tell us what's <span class="gold-italic">on your mind.</span></h1>
            <p class="lead">Questions about events, membership, accessibility, partnerships, or something we forgot to put on the internet? Start here.</p>
          </div>
          <div class="gradient-card">
            <div><h3 style="color:#fff;font-size:1.8rem;">A real human will read it.<br />Novel, we know.</h3></div>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:26px;">
          <div class="card accent-top" style="--accent:var(--berry);"><h3>Events</h3><p class="lead" style="font-size:0.9rem;">Questions about a listing, access details, or attending? We'll help you get oriented.</p></div>
          <div class="card accent-top" style="--accent:var(--blue);"><h3>Membership</h3><p class="lead" style="font-size:0.9rem;">Thinking about applying or checking an application? Choose Membership below.</p></div>
          <div class="card accent-top" style="--accent:var(--emerald);"><h3>Accessibility</h3><p class="lead" style="font-size:0.9rem;">Tell us what information or accommodation you need. We'll respond directly and privately.</p></div>
        </div>

        <div class="card" style="padding:30px;">
          <div class="grid-2" style="gap:32px;align-items:start;">
            <div>
              <p class="eyebrow">We're Here to Help</p>
              <h2>Send us a message.</h2>
              <p class="lead" style="font-size:0.95rem;">Pick the closest topic, tell us what you need, and skip the formalities. Clear beats clever.</p>
              <div class="privacy-note">
                <strong>Respectful and private.</strong><br />
                Please do not include sensitive personal, medical, or payment information.
              </div>
            </div>
            <form id="contactForm">
              <div class="form-grid">
                <div class="field">
                  <label for="nameInput">Name</label>
                  <input id="nameInput" type="text" placeholder="What should we call you?" required />
                </div>
                <div class="field">
                  <label for="emailInput">Email</label>
                  <input id="emailInput" type="email" placeholder="you@example.com" required />
                </div>
              </div>
              <div class="field">
                <label for="topicSelect">What can we help with?</label>
                <select id="topicSelect">
                  <option value="">Choose a topic</option>
                  <option value="Events">Events</option>
                  <option value="Membership">Membership</option>
                  <option value="Accessibility">Accessibility</option>
                  <option value="Community Concern">Community Concern</option>
                </select>
              </div>
              <div class="field">
                <label for="msgInput">Message</label>
                <textarea id="msgInput" placeholder="Tell us what you need..." required></textarea>
              </div>
              <div style="display:flex;justify-content:flex-end;">
                <button class="btn btn-coral" type="submit">Send message</button>
              </div>
              <div class="toast" id="formToast" role="status"></div>
            </form>
          </div>
        </div>

        <div class="banner-dark">
          <div><strong>Need to report a community concern?</strong><br /><span class="lead" style="font-size:0.9rem;">Use the dedicated concern form so the appropriate team can review it promptly and privately.</span></div>
          <button class="btn btn-berry" type="button" onclick="openTopic('Community Concern')">Report a concern</button>
        </div>
      </section>
    </main>

    <footer class="fwb-footer">
      <div class="container footer-inner">
        <div>© 2026 FunWithBenefits · 21+</div>
        <div class="footer-links">
          <button data-nav="about" type="button">Privacy</button>
          <button data-nav="contact" data-topic="Accessibility" type="button">Accessibility</button>
          <button data-nav="contact" type="button">Contact</button>
        </div>
      </div>
    </footer>
  </div>

  <script>
    (function () {
      const navButtons = document.querySelectorAll('[data-nav]');
      const views = document.querySelectorAll('.view');
      const headerNavBtns = document.querySelectorAll('.nav-links .nav-btn');
      const navLinks = document.getElementById('navLinks');
      const burgerBtn = document.getElementById('burgerBtn');

      function postHeight() {
        const height = document.documentElement.scrollHeight || document.body.scrollHeight;
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'fwb-resize', height }, '*');
        }
      }

      function showView(viewId, topic) {
        views.forEach(v => v.classList.toggle('active', v.id === 'view-' + viewId));
        headerNavBtns.forEach(b => b.classList.toggle('active', b.dataset.nav === viewId));
        if (topic) {
          const sel = document.getElementById('topicSelect');
          if (sel) sel.value = topic;
        }
        navLinks.classList.remove('open');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(postHeight, 80);
      }

      window.openTopic = function (topic) {
        showView('contact', topic);
      };

      navButtons.forEach(btn => {
        btn.addEventListener('click', () => showView(btn.dataset.nav, btn.dataset.topic));
      });

      burgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        setTimeout(postHeight, 60);
      });

      const chips = document.querySelectorAll('#guideFilters .chip');
      const cards = document.querySelectorAll('#guideGrid [data-cat]');

      window.setGuideFilter = function (filter) {
        showView('resources');
        chips.forEach(c => c.classList.toggle('active', c.dataset.filter === filter));
        cards.forEach(card => {
          card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
        });
        setTimeout(postHeight, 60);
      };

      chips.forEach(chip => {
        chip.addEventListener('click', () => setGuideFilter(chip.dataset.filter));
      });

      const form = document.getElementById('contactForm');
      const toast = document.getElementById('formToast');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('nameInput').value.trim();
        const topic = document.getElementById('topicSelect').value || 'General';
        toast.textContent = `Saved locally for ${name || 'you'} (${topic}). Connect Formspree, Wix Automations, or your backend webhook to receive submissions.`;
        toast.style.display = 'block';
        form.reset();
        setTimeout(postHeight, 60);
      });

      window.addEventListener('load', postHeight);
      window.addEventListener('resize', postHeight);
      if ('ResizeObserver' in window) {
        new ResizeObserver(postHeight).observe(document.getElementById('fwbRoot'));
      }
    })();
  </script>
</body>
</html>