import Image from "next/image";

const ventures = [
  {
    number: "01",
    name: "DiaryBub",
    category: "Reflection",
    statement: "A quieter place to hear yourself think.",
    description:
      "Private journaling, thoughtful guidance, and trusted one-to-one support—designed for understanding, not performance.",
    logo: "/diarybub-w-title.png",
    href: "https://diarybub.com",
    tone: "cyan",
    principle: "Know yourself",
  },
  {
    number: "02",
    name: "CallUpOnIt",
    category: "Communication",
    statement: "Keep a promise across time.",
    description:
      "Messages, reminders, and voice touchpoints that help intentions survive the distance between now and later.",
    logo: "/calluponitlogo.webp",
    href: "https://calluponit.com",
    tone: "orange",
    principle: "Reach through time",
  },
  {
    number: "03",
    name: "PopRuler",
    category: "Collective understanding",
    statement: "Give good ideas room to rise.",
    description:
      "Prompts, responses, and voting shaped for thoughtful participation—so communities can decide with clarity.",
    logo: "/popruler-hero-logo.webp",
    href: "https://popruler.com",
    tone: "gold",
    principle: "Decide together",
  },
];

const values = [
  ["Attention", "is worth protecting."],
  ["Listening", "can be more powerful than speaking."],
  ["AI", "should support wisdom, not replace it."],
  ["Alignment", "is the foundation of real trust."],
];

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label="Playful Machine Inc. home">
          <Image
            src="/playfulmachine.png"
            alt=""
            width={56}
            height={56}
            loading="eager"
          />
          <span>
            Playful Machine <small>Inc.</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#ventures">Ventures</a>
          <a href="#principles">Principles</a>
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
              Three brands. One Company.
              Built to <em>help people</em> think, connect, and act with intention and joy.
            </h1>
            <p className="hero-intro">
              Human flourishing depends upon the quality of our decisions, and technology should help us make better ones.
            </p>
            <a className="text-link" href="#ventures">
              Meet the family <Arrow />
            </a>
          </div>

          <div className="hero-mark" aria-label="Playful Machine Inc. logo">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <p className="orbit-note note-one">Playful by nature</p>
            <p className="orbit-note note-two">Built with intention</p>
            <div className="logo-disc">
              <Image
                src="/playfulmachine.png"
                alt="Playful Machine Inc. monkey logo"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 900px) 42vw, 80vw"
              />
            </div>
          </div>
        </section>
        <section className="manifesto-band" aria-label="Company philosophy">
          <div className="wrap manifesto-inner">
            <span className="asterisk">✦</span>
            <p>
              Technology should make life feel <em>more human</em>—not more
              noisy, addictive, or automatic.
            </p>
            <span className="asterisk">✦</span>
          </div>
        </section>

        <section className="beliefs wrap" aria-labelledby="beliefs-title">
          <div className="beliefs-heading">
            <p className="eyebrow"><span /> What we believe</p>
            <span className="beliefs-number" aria-hidden="true">01 — 05</span>
          </div>
          <div className="beliefs-copy">
            <h2 id="beliefs-title">
              We believe software should help people become <em>wiser.</em>
            </h2>
            <div className="beliefs-body">
              <p>
                The most important decisions people make are not merely
                computational. They concern how we understand ourselves, how
                we relate to others, and how we act over time.
              </p>
              <p>
                Artificial intelligence has made software easier to build than
                at any point in history. Yet the world’s greatest need is not
                more software—it is better judgment.
              </p>
              <p>
                We believe technology should strengthen human judgment rather
                than replace it.
              </p>
              <p>
                Every company we build exists to help people make wiser
                decisions: individually, across time, and together.
              </p>
            </div>
          </div>
        </section>

        <section className="ventures wrap" id="ventures">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Our ventures</p>
              <h2>One family.<br />Three ways forward.</h2>
            </div>
            <p>
              Each product starts from a different human need. Together, they
              form a path from self-knowledge to shared understanding.
            </p>
          </div>

          <div className="venture-list">
            {ventures.map((venture) => (
              <a
                className={`venture-card ${venture.tone}`}
                href={venture.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${venture.name} (opens in a new tab)`}
                key={venture.name}
              >
                <div className="venture-number">{venture.number}</div>
                <div className="venture-image">
                  <div className="image-halo" />
                  <Image
                    src={venture.logo}
                    alt={`${venture.name} logo`}
                    fill
                    className="venture-logo"
                    sizes="(min-width: 900px) 23vw, 70vw"
                  />
                </div>
                <div className="venture-copy">
                  <p className="venture-category">{venture.category}</p>
                  <h3>{venture.name}</h3>
                  <h4>{venture.statement}</h4>
                  <p>{venture.description}</p>
                  <div className="venture-foot">
                    <span>{venture.principle}</span>
                    <span className="round-arrow"><Arrow /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="principles" id="principles">
          <div className="wrap principles-grid">
            <div className="principles-title">
              <p className="eyebrow light"><span /> Our operating system</p>
              <h2>A few things<br />we believe.</h2>
              <p className="principles-note">
                We build slowly enough to ask hard questions—and boldly enough
                to make the answers useful.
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
            <Image src="/playfulmachine.png" alt="" fill sizes="180px" />
          </div>
          <div>
            <p className="eyebrow"><span /> The long game</p>
            <h2>Build things people are grateful exist.</h2>
            <p>
              We&apos;re creating an enduring family of products for clearer
              minds, stronger connections, and healthier communities.
            </p>
            <a className="button" href="mailto:support@playfulmachine.com">
              Start a conversation <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <div className="brand footer-brand">
            <Image src="/playfulmachine.png" alt="" width={42} height={42} />
            <span>Playful Machine <small>Inc.</small></span>
          </div>
          <p>Reflection · Intention · Wiser decisions</p>
          <p>© {new Date().getFullYear()} Playful Machine Inc.</p>
        </div>
      </footer>
    </div>
  );
}
