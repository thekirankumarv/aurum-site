import { Mark } from "./mark";
import { Shot } from "./shot";
import { shots } from "./shots";
import { COFFEE, LATEST, RELEASES, REPO, SITE, latest } from "./site";
import { Tour, type Step } from "./tour";

export const revalidate = 3600;

const mb = (bytes: number) => `${(bytes / 1048576).toFixed(0)} MB`;

const metals = [
  { sym: "Au", name: "Gold", tag: "24K · 22K · 18K · 14K", unit: "per gram", tone: "gold" },
  { sym: "Ag", name: "Silver", tag: "999 fine", unit: "per kg", tone: "silver" },
  { sym: "Pt", name: "Platinum", tag: "999 fine", unit: "per gram", tone: "platinum" },
];

const steps: Step[] = [
  {
    shot: shots.markets,
    kicker: "Markets",
    title: "Three metals, one glance.",
    body: "Gold, silver and platinum on one screen with today's move and a trend line for the session. Prices refresh every 15 seconds while the app is open.",
    points: ["Each change flashes green or red", "Live, Paused or Offline status with USD/INR", "Last good price is always kept"],
    alt: "Markets screen with gold, silver and platinum prices",
  },
  {
    shot: shots.detail,
    kicker: "Gold detail",
    title: "Every purity, every range.",
    body: "Switch between 24K, 22K, 18K and 14K, turn 3% GST on or off, and drag a finger across the chart to read the price at any moment.",
    points: ["1 day, 1 month and 3 month charts", "Today's IBJA rate and the day's range", "Price per gram and per 10 g"],
    alt: "Gold detail screen with purity tabs and a 1-day chart",
  },
  {
    shot: shots.newAlert,
    kicker: "New alert",
    title: "Name your price.",
    body: "Pick a metal and purity, choose falls below or rises above, and set the target with one tap: 1%, 3%, 5% or 10% from today.",
    points: ["Any metal, any purity", "Compare against the GST-inclusive price", "One alert fires once, then switches off"],
    alt: "New alert sheet with a target 3% below the current price",
  },
  {
    shot: shots.alerts,
    kicker: "Alerts",
    title: "Checked even when the app is closed.",
    body: "Aurum checks your alerts every 15 minutes in the background and sends a notification the moment a price crosses your line.",
    points: ["A bar shows how close each alert is", "Pause, re-arm or delete with a tap", "Fired alerts stay on the list"],
    alt: "Alerts list with a gold alert and its distance to target",
  },
  {
    shot: shots.settings,
    kicker: "Updates",
    title: "Updates from inside the app.",
    body: "Settings checks this project's GitHub releases, shows what's new, then downloads and installs the update with a progress bar. No store needed.",
    points: ["Background check at most every 12 hours", "Download verified with SHA-256", "Full release history one tap away"],
    alt: "Settings screen with the updates section",
  },
];

const gallery: [keyof typeof shots, string][] = [
  ["markets", "Markets"],
  ["detail", "Gold detail"],
  ["newAlert", "New alert"],
  ["alerts", "Alerts"],
  ["settings", "Settings"],
  ["marketsLight", "Light theme"],
];

const extras = [
  ["Live, not daily", "World spot price × USD/INR, refreshed every 15 seconds and matched to the latest IBJA rate."],
  ["Offline-safe", "A failed fetch keeps the last good price and the app says Offline. It never shows a blank."],
  ["GST either way", "Prices exclude 3% GST by default. One switch shows what you'll actually pay."],
  ["Light and dark", "Navy at night, champagne by day, following your phone's theme. The widget too."],
  ["Made to feel good", "Charts draw in, prices flash on change, controls slide and every tap gives a light haptic tick."],
  ["Private by default", "No account, no ads, no trackers and no server of its own. Everything stays on your phone."],
];

const sources = [
  ["World spot price", "Swissquote public quotes", "Gold, silver and platinum in USD per ounce"],
  ["USD/INR", "Yahoo Finance", "Converts the world price to rupees"],
  ["Official Indian rate", "IBJA", "Includes import duty and the local premium"],
  ["Today's change", "Yahoo Finance futures", "GC=F, SI=F and PL=F against yesterday's close"],
];

const faq = [
  [
    "Why does my jeweller quote a different price?",
    "Aurum shows the bullion rate. A jeweller adds making charges, and some add their own margin. Use Aurum to know the base price before you walk in.",
  ],
  [
    "How is the live price matched to IBJA?",
    "When IBJA publishes a new rate, Aurum works out the gap between it and the world price in rupees. Until the next IBJA rate, it applies that same gap to the live world price, so the number moves with the market without drifting from the official rate.",
  ],
  ["Is it free?", "Yes. No ads, no subscriptions, no account. The source code is on GitHub under the MIT License."],
  ["Why isn't it on the Play Store?", "It's a personal open-source project shipped as a signed APK on GitHub. The app updates itself from the same releases."],
  ["Does it work on iPhone?", "Not yet. Aurum is Android only, version 7.0 or newer."],
];

function Download({ href, label, meta }: { href: string; label: string; meta: string }) {
  return (
    <div className="cta">
      <a className="btn" href={href}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </svg>
        {label}
      </a>
      <span className="cta-meta">{meta}</span>
    </div>
  );
}

function Spark({ tone, d }: { tone: string; d: string }) {
  return (
    <svg className={`spark ${tone}`} viewBox="0 0 200 48" preserveAspectRatio="none" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const sparks = ["M0 38 L20 30 L40 34 L60 22 L80 26 L100 16 L120 20 L140 12 L160 18 L180 8 L200 10", "M0 30 L25 34 L50 26 L75 30 L100 20 L125 24 L150 14 L175 18 L200 12", "M0 14 L25 18 L50 12 L75 22 L100 20 L125 28 L150 24 L175 32 L200 30"];

export default async function Home() {
  const rel = await latest();
  const href = rel?.url ?? LATEST;
  const meta = rel ? `v${rel.version} · ${mb(rel.size)} · Android 7.0+` : "Free · Android 7.0+";

  const ld = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Aurum",
    operatingSystem: "Android 7.0+",
    applicationCategory: "FinanceApplication",
    url: SITE,
    downloadUrl: href,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    ...(rel && { softwareVersion: rel.version, fileSize: mb(rel.size) }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="backdrop" aria-hidden />

      <header className="nav">
        <a className="brand" href="#top" aria-label="Aurum home">
          <span className="brand-mark">
            <Mark size={22} />
          </span>
          Aurum
        </a>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#widget">Widget</a>
          <a href="#prices">How prices work</a>
          <a href="#install">Install</a>
        </nav>
        <div className="nav-end">
          <a className="nav-git" href={REPO} aria-label="Source on GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
            </svg>
          </a>
          <a className="btn btn-sm" href={href}>
            Download
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="pill">
              <i className="dot" /> Live Indian rates · open source
            </p>
            <h1>
              Gold, priced <em>live.</em>
            </h1>
            <p className="lede">
              Aurum tracks gold, silver and platinum in rupees every 15 seconds, matched to the official IBJA rate. Charts for every purity, alerts that fire even when the app is closed, and a widget for your home screen.
            </p>
            <Download href={href} label="Download for Android" meta={meta} />
            <ul className="hero-facts">
              <li>
                <b>15 s</b> live refresh
              </li>
              <li>
                <b>4</b> gold purities
              </li>
              <li>
                <b>0</b> ads or accounts
              </li>
            </ul>
          </div>
          <div className="hero-visual">
            <svg className="hero-line" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="hl" x1="0" x2="1">
                  <stop offset="0" stopColor="#E5C07B" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#E5C07B" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#FBE7B0" />
                </linearGradient>
              </defs>
              <path d="M0 250 L60 230 L110 240 L170 190 L230 205 L290 150 L350 165 L410 110 L470 125 L530 70 L600 40" />
            </svg>
            <div className="phone hero-phone">
              <Shot src={shots.markets} alt="Aurum's Markets screen" sizes="(max-width: 720px) 66vw, 320px" priority />
            </div>
            <div className="hero-widget">
              <Shot src={shots.widget} alt="Aurum widget on a home screen" sizes="(max-width: 720px) 60vw, 300px" priority />
            </div>
          </div>
        </section>

        <section className="metals" aria-label="Metals tracked">
          {metals.map((m, i) => (
            <div key={m.name} className={`metal ${m.tone}`} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="metal-head">
                <span className="sym">{m.sym}</span>
                <div>
                  <b>{m.name}</b>
                  <span>
                    {m.tag} · {m.unit}
                  </span>
                </div>
              </div>
              <Spark tone={m.tone} d={sparks[i]} />
            </div>
          ))}
        </section>

        <section id="features" className="section">
          <div className="section-head" data-reveal>
            <p className="kicker">Inside the app</p>
            <h2>Built for the number you check every morning.</h2>
            <p>Five screens, one design system, and motion that never gets in the way.</p>
          </div>
          <Tour steps={steps} />
        </section>

        <section id="widget" className="section widget">
          <div className="widget-copy" data-reveal>
            <p className="kicker">Home-screen widget</p>
            <h2>The rate, without opening anything.</h2>
            <p>24K price, today&apos;s change and a trend line, with 22K, 18K and silver underneath. It refreshes in the background every 15 minutes and follows your phone&apos;s light and dark theme.</p>
            <div className="sizes">
              <span>
                <i style={{ width: 22, height: 11 }} />
                2×1
              </span>
              <span>
                <i style={{ width: 40, height: 11 }} />
                4×1
              </span>
              <span>
                <i style={{ width: 40, height: 22 }} />
                4×2
              </span>
            </div>
            <p className="note">Resize it and the layout switches on its own. Tap to refresh or to open the app.</p>
          </div>
          <div className="widget-shot" data-reveal>
            <Shot src={shots.widget} alt="Aurum 4×2 widget showing 24K gold, today's change and a trend line" sizes="(max-width: 720px) 92vw, 560px" />
          </div>
        </section>

        <section className="section">
          <div className="section-head" data-reveal>
            <p className="kicker">Everything else</p>
            <h2>Small things, done properly.</h2>
          </div>
          <div className="grid">
            {extras.map(([t, b], i) => (
              <article key={t} className="card" data-reveal style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                <h3>{t}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="screens" className="section">
          <div className="section-head" data-reveal>
            <p className="kicker">Screens</p>
            <h2>Every screen, dark and light.</h2>
          </div>
          <div className="rail" data-reveal>
            {gallery.map(([k, caption]) => (
              <figure key={k}>
                <div className="phone phone-sm">
                  <Shot src={shots[k]} alt={caption} sizes="(max-width: 720px) 58vw, 220px" />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="prices" className="section">
          <div className="section-head" data-reveal>
            <p className="kicker">How prices work</p>
            <h2>Live like the world market. Anchored like IBJA.</h2>
            <p>IBJA publishes India&apos;s reference rate twice a day. Aurum keeps it moving in between.</p>
          </div>
          <div className="formula" data-reveal>
            <span>World spot</span>
            <i>×</i>
            <span>USD/INR</span>
            <i>×</i>
            <span>IBJA factor</span>
            <i>=</i>
            <span className="out">Live ₹ price</span>
          </div>
          <div className="table" data-reveal>
            {sources.map(([what, src, note]) => (
              <div key={what} className="row">
                <b>{what}</b>
                <span className="src">{src}</span>
                <span className="muted">{note}</span>
              </div>
            ))}
          </div>
          <p className="fine" data-reveal>
            22K, 18K and 14K use IBJA&apos;s own ratios to 24K. No API keys and no server: the app talks to these sources directly. Rates are indicative; your jeweller&apos;s price includes making charges.
          </p>
        </section>

        <section id="install" className="section">
          <div className="section-head" data-reveal>
            <p className="kicker">Install</p>
            <h2>Three steps, then it updates itself.</h2>
          </div>
          <ol className="steps">
            <li data-reveal>
              <b>Download the APK</b> on your Android phone from the <a href={LATEST}>latest release</a>.
            </li>
            <li data-reveal style={{ transitionDelay: "70ms" }}>
              <b>Open it</b> and allow installs from your browser or file manager if Android asks.
            </li>
            <li data-reveal style={{ transitionDelay: "140ms" }}>
              <b>Add the widget</b> from your home screen&apos;s widget picker. Search &ldquo;Aurum&rdquo;.
            </li>
          </ol>
          <p className="fine" data-reveal>
            Later versions install from <b>Settings › Updates</b> inside the app. Every build is on <a href={RELEASES}>GitHub releases</a> with its SHA-256.
          </p>
        </section>

        <section className="section">
          <div className="section-head" data-reveal>
            <p className="kicker">FAQ</p>
            <h2>Good questions.</h2>
          </div>
          <div className="faq">
            {faq.map(([q, a]) => (
              <details key={q} data-reveal>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final" data-reveal>
          <span className="final-mark">
            <Mark size={56} />
          </span>
          <h2>Know the rate before you walk in.</h2>
          <Download href={href} label="Download Aurum" meta={meta} />
        </section>
      </main>

      <footer className="foot">
        <span>
          <Mark size={16} /> Aurum · MIT License · Kiran Kumar V
        </span>
        <span className="foot-links">
          <a href={REPO}>Source</a>
          <a href={RELEASES}>Releases</a>
          <a href={COFFEE} target="_blank" rel="noopener noreferrer">
            Buy me a coffee
          </a>
        </span>
      </footer>
    </>
  );
}
