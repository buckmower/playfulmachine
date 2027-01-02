import Image from "next/image";
import { BUSINESS_PHONE, BUSINESS_PHONE_DISPLAY } from "./contact";

const ventures = [
  {
    number: "01",
    name: "DiaryBub",
    category: "Personal · journaling",
    statement: "Quite possibly the best journaling app ever invented.",
    description:
      "Multiple journal Bubbles, human guidance, and Bubba AI. Journal privately or share with your people, without a public feed.",
    illustration: "diary",
    href: "https://diarybub.com",
    tone: "diary",
    linkLabel: "Visit DiaryBub",
  },
  {
    number: "02",
    name: "CallUpOnIt",
    category: "Personal · reminders",
    statement: "A reminder that really arrives.",
    description:
      "Schedule a text, WhatsApp message, email, or phone call to reach you when future-you needs it.",
    illustration: "reminders",
    href: "https://calluponit.com",
    tone: "reminders",
    linkLabel: "Visit CallUpOnIt",
  },
  {
    number: "03",
    name: "PopRuler",
    category: "Communities · decisions",
    statement: "Make group decisions together.",
    description:
      "Communities gather around prompts, share ideas, discuss options, and vote or evaluate them together.",
    illustration: "popruler",
    href: "https://popruler.com",
    tone: "popruler",
    linkLabel: "Visit PopRuler",
  },
  {
    number: "04",
    name: "Foodlala.land",
    category: "Work · food",
    statement: "A better lunch break, on repeat.",
    description:
      "Hand-crafted weekly office lunches, delivered on a schedule that works for teams in West Hollywood and Beverly Hills.",
    illustration: "foodlala",
    href: "https://foodlala.land",
    tone: "foodlala",
    linkLabel: "Visit Foodlala.land",
  },
  {
    number: "05",
    name: "AIChartAgent.com",
    category: "Healthcare · in development",
    statement: "Clinical charting, with AI at your side.",
    description:
      "A desktop AI assistant in development to help surgeons review chart context and draft follow-up notes for their review.",
    illustration: "chart",
    href: "https://aichartagent.com",
    tone: "chart",
    linkLabel: "Visit AIChartAgent.com",
  },
  {
    number: "06",
    name: "MITW",
    subtitle: "Museums in the Wild",
    category: "Art · in development",
    statement: "Let art find a place in the world.",
    description:
      "An iPhone-first augmented-reality project for discovering approved paintings on real walls and seeing art in place.",
    illustration: "mitw",
    href: "https://museumsinthewild.com",
    tone: "mitw",
    linkLabel: "Visit MITW",
  },
];

const values = [
  ["Useful", "before clever."],
  ["People", "stay in the driver's seat."],
  ["Curiosity", "is a good place to start."],
  ["Delight", "belongs in the details."],
];

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function VentureIllustration({
  kind,
}: {
  kind: (typeof ventures)[number]["illustration"];
}) {
  return (
    <svg
      className="venture-illustration"
      viewBox="0 0 360 250"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="art-background" width="360" height="250" rx="5" />
      <circle className="art-sun" cx="287" cy="51" r="28" />
      <path className="art-orbit" d="M27 194c49 29 80 36 128 34" />

      {kind === "diary" && (
        <g className="art-line">
          <path className="art-cover" d="M91 72q0-10 11-10h73q12 0 12 12v113H105q-14 0-14-13z" />
          <path className="art-cover" d="M187 74q0-12 12-12h58q12 0 12 12v101q0 12-12 12h-70z" />
          <path d="M187 76v109" />
          <path d="M116 91h48m-48 17h49m-49 17h35m50-24h36m-36 17h36m-36 17h25" />
          <path className="art-accent-fill" d="M147 160c-12-9-22 9 0 21 22-12 12-30 0-21z" />
          <path d="M105 202q43-8 82 0 36-8 69 0" />
        </g>
      )}

      {kind === "reminders" && (
        <g className="art-line">
          <rect className="art-panel" x="137" y="38" width="90" height="174" rx="19" />
          <path d="M164 54h36" />
          <rect className="art-accent-fill" x="151" y="75" width="62" height="44" rx="9" />
          <path d="M161 91h39m-39 13h26" />
          <circle className="art-paper" cx="182" cy="155" r="20" />
          <path d="M182 143v13l9 6" />
          <path d="M116 104q-26 22 0 44m132-44q26 22 0 44" />
          <path d="M103 117l10-13 2 16m144 0 2-16 10 13" />
        </g>
      )}

      {kind === "popruler" && (
        <g className="art-line">
          <path className="art-panel" d="M88 73q0-10 10-10h126q10 0 10 10v82q0 10-10 10h-56l-27 23v-23H98q-10 0-10-10z" />
          <circle className="art-accent-fill" cx="123" cy="108" r="13" />
          <circle className="art-paper" cx="161" cy="108" r="13" />
          <circle className="art-paper" cx="199" cy="108" r="13" />
          <path d="m118 108 4 4 7-9m27 5h24m-24 9h19m-24 27h47" />
          <path d="m229 77 11 11 21-23" />
          <path d="M102 201h158m-145 0v-18m35 18v-29m35 29v-44m35 44v-60" />
        </g>
      )}

      {kind === "foodlala" && (
        <g className="art-line">
          <circle className="art-panel" cx="177" cy="134" r="70" />
          <circle className="art-paper" cx="177" cy="134" r="50" />
          <path className="art-accent-fill" d="M159 142q-18-25 4-37 4 18 16 19 5-19 23-18-4 29-23 39-10 6-20-3z" />
          <path d="M179 154q3-17 19-30m-46 19q-13-6-18-18" />
          <path className="art-leaf" d="M117 75q-30-14-35-40 31 2 42 26m-28 14q-22-5-34-23 24-5 39 10" />
          <path d="M253 188q22 7 41 0m-35 13q18 6 34 0" />
          <circle className="art-dot" cx="142" cy="115" r="4" />
          <circle className="art-dot" cx="206" cy="119" r="4" />
        </g>
      )}

      {kind === "chart" && (
        <g className="art-line">
          <rect className="art-panel" x="76" y="50" width="208" height="146" rx="12" />
          <path d="M76 78h208" />
          <circle className="art-accent-fill" cx="95" cy="64" r="4" />
          <circle className="art-paper" cx="109" cy="64" r="4" />
          <path d="M99 104h64m-64 13h42m-42 13h51" />
          <path d="m177 158 22-23 18 11 35-39" />
          <path d="M178 166h78m-78 0v-43m78 43v-53" />
          <path className="art-accent-fill" d="m248 96 8 2-3 8" />
          <path d="m247 50 5-13 5 13 13 5-13 5-5 13-5-13-13-5z" />
        </g>
      )}

      {kind === "mitw" && (
        <g className="art-line">
          <rect className="art-panel" x="103" y="42" width="154" height="157" rx="5" />
          <rect className="art-paper" x="117" y="56" width="126" height="128" rx="2" />
          <circle className="art-accent-fill" cx="210" cy="84" r="13" />
          <path className="art-land" d="m117 157 37-43 25 24 19-19 45 42v23H117z" />
          <path d="M87 201h188m-171 0 13 17h114l13-17" />
          <path d="M90 76h-14v-14m206 14h14v-14M90 164h-14v14m206-14h14v14" />
          <path className="art-dash" d="M67 110q-17 23 0 45m226-45q17 23 0 45" />
        </g>
      )}
    </svg>
  );
}

function VentureCard({ venture }: { venture: (typeof ventures)[number] }) {
  const contents = (
    <>
      <div className="venture-number">{venture.number}</div>
      <div className={`venture-image art-${venture.illustration}`}>
        <VentureIllustration kind={venture.illustration} />
      </div>
      <div className="venture-copy">
        <p className="venture-category">{venture.category}</p>
        <h3>{venture.name}</h3>
        {venture.subtitle && <p className="venture-subtitle">{venture.subtitle}</p>}
        <h4>{venture.statement}</h4>
        <p className="venture-description">{venture.description}</p>
        <div className="venture-foot">
          <span>{venture.linkLabel}</span>
          {venture.href ? (
            <span className="round-arrow"><Arrow /></span>
          ) : (
            <span className="status-dot" aria-hidden="true" />
          )}
        </div>
      </div>
    </>
  );

  if (venture.href) {
    return (
      <a
        className={`venture-card ${venture.tone}`}
        href={venture.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${venture.linkLabel} (opens in a new tab)`}
        key={venture.name}
      >
        {contents}
      </a>
    );
  }

  return (
    <article className={`venture-card ${venture.tone}`} key={venture.name}>
      {contents}
    </article>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label="Playful Machine home">
          <Image
            src="/thebogglerinc.webp"
            alt=""
            width={56}
            height={56}
            loading="eager"
          />
          <span>Playful Machine</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#ventures">Projects</a>
          <a href="#principles">How we work</a>
          <a className="nav-cta" href="mailto:support@playfulmachine.com">
            Say hello <Arrow />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Independent product studio</p>
            <h1>
              We make useful things for <em>real life.</em>
            </h1>
            <p className="hero-intro">
              Playful Machine is an independent product studio building
              thoughtful tools for the everyday: to tell a story, remember what
              matters, share a meal, make a decision, care for a patient, or
              find a new perspective in a museum.
            </p>
            <a className="text-link" href="#ventures">
              Meet the projects <Arrow />
            </a>
          </div>

          <div className="hero-mark" aria-label="Playful Machine studio mark">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <p className="orbit-note note-one">Curious by nature</p>
            <p className="orbit-note note-two">Made with care</p>
            <div className="logo-disc">
              <Image
                src="/thebogglerinc.webp"
                alt="Playful Machine's smiling monkey mascot"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 900px) 42vw, 80vw"
              />
            </div>
          </div>
        </section>

        <section className="manifesto-band" aria-label="Studio philosophy">
          <div className="wrap manifesto-inner">
            <span className="asterisk" aria-hidden="true">✦</span>
            <p>
              Technology can make everyday life a little more <em>human.</em>
            </p>
            <span className="asterisk" aria-hidden="true">✦</span>
          </div>
        </section>

        <section className="beliefs wrap" aria-labelledby="beliefs-title">
          <div className="beliefs-heading">
            <p className="eyebrow"><span /> What we make</p>
            <span className="beliefs-number" aria-hidden="true">A studio of many ideas</span>
          </div>
          <div className="beliefs-copy">
            <h2 id="beliefs-title">
              Different little worlds.<br />One <em>big curiosity.</em>
            </h2>
            <div className="beliefs-body">
              <p>
                Some ideas start with a personal moment. Others begin with a
                team, a community, a clinician, or a place full of art.
              </p>
              <p>
                We bring them to life as independent products—each with its own
                purpose, personality, and point of view.
              </p>
              <p>
                What connects them is the belief that useful technology can
                solve real problems and still leave room for delight.
              </p>
            </div>
          </div>
        </section>

        <section className="ventures wrap" id="ventures">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> The portfolio</p>
              <h2>Made for real life.<br />And all its little turns.</h2>
            </div>
            <p>
              From a private journal to a shared lunch, from clinical tools to
              art in unexpected places—these are the ideas we&apos;re building.
            </p>
          </div>

          <div className="venture-list">
            {ventures.map((venture) => (
              <VentureCard venture={venture} key={venture.name} />
            ))}
          </div>
        </section>

        <section className="principles" id="principles">
          <div className="wrap principles-grid">
            <div className="principles-title">
              <p className="eyebrow light"><span /> How we work</p>
              <h2>Playful in spirit.<br />Serious about useful.</h2>
              <p className="principles-note">
                We like curious questions, thoughtful craft, and making
                technology that earns a place in people&apos;s lives.
              </p>
            </div>
            <ol className="values-list">
              {values.map(([lead, rest], index) => (
                <li key={lead}>
                  <span>0{index + 1}</span>
                  <p><strong>{lead}</strong> {rest}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="closing wrap">
          <div className="closing-mark">
            <Image src="/thebogglerinc.webp" alt="" fill sizes="180px" />
          </div>
          <div>
            <p className="eyebrow"><span /> Have a good idea?</p>
            <h2>Let&apos;s make something that matters.</h2>
            <p>
              We&apos;re always interested in thoughtful problems, unexpected
              perspectives, and products that make life work a little better.
            </p>
            <a className="button" href="mailto:support@playfulmachine.com">
              Start a conversation <Arrow />
            </a>
            <p className="business-phone"><a href={`tel:${BUSINESS_PHONE}`}>Call {BUSINESS_PHONE_DISPLAY}</a></p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <div className="brand footer-brand">
            <Image src="/thebogglerinc.webp" alt="" width={42} height={42} />
            <span>Playful Machine</span>
          </div>
          <p>Thoughtful products for real life</p>
          <p>© {new Date().getFullYear()} Playful Machine<br />Founded by <a href="https://buildwithbuckley.com/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>William Reed Buckley Mower</a>.<br /><a href={`tel:${BUSINESS_PHONE}`} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{BUSINESS_PHONE_DISPLAY}</a></p>
        </div>
      </footer>
    </div>
  );
}
