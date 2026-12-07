import { useEffect, useMemo, useRef, useState } from "react";
import Diagram from "./Diagram";
import { contact, offCall, stack, systems, timeline, type Kind } from "./data";
import resumePdf from "./assets/resume_tanishqtiwari_.pdf";
import "./portfolio.css";

const NAME = ["Tanishq", "Tiwari"];
const filters: ("All" | Kind)[] = ["All", "Backend", "AI", "Full-stack", "Infra", "Real-time"];
const sections = [
  { id: "systems", label: "Systems" },
  { id: "log", label: "Log" },
  { id: "contact", label: "Contact" },
];

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return (localStorage.getItem("theme") as "dark" | "light") || "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* private mode: the theme just resets on reload */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))] as const;
}

function useScrollState() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);
  return { progress, active };
}

function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 20);
  }, [open]);
  const close = () => {
    setQ("");
    onClose();
  };
  const items = useMemo(
    () => [
      ...sections.map((s) => ({ label: s.label, href: `#${s.id}` })),
      ...systems.map((s) => ({ label: s.title, href: `#${s.slug}` })),
      { label: "Résumé", href: resumePdf },
      { label: "Email", href: "mailto:tanishqtiwari2020@gmail.com" },
    ],
    [],
  );
  const shown = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8);
  if (!open) return null;
  return (
    <div className="palette-wrap" onClick={close}>
      <div className="palette" role="dialog" aria-label="Search" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Jump to…"
          onKeyDown={(e) => {
            if (e.key === "Enter" && shown[0]) {
              location.href = shown[0].href;
              close();
            }
          }}
        />
        {shown.map((i) => (
          <a key={i.href + i.label} href={i.href} onClick={close}>
            {i.label}
          </a>
        ))}
        {!shown.length && <p>Nothing matches.</p>}
      </div>
    </div>
  );
}

function Deck() {
  const [i, setI] = useState(0);
  const s = systems[i];
  const go = (d: number) => setI((n) => (n + d + systems.length) % systems.length);
  return (
    <div className="deck">
      <div className="deck-stack">
        <div className="polaroid back2" />
        <div className="polaroid back1" />
        <article className="polaroid front tape" key={s.slug}>
          <div className="shot">
            <Diagram system={s} compact />
          </div>
          <p className="idx">
            {String(i + 1).padStart(2, "0")} <span className="chip">{s.kind}</span>
          </p>
          <h3>{s.title}</h3>
          <p className="where">
            {s.where} · {s.tags.slice(0, 3).join(", ")}
          </p>
          <a className="open" href={`#${s.slug}`}>
            Open case file
          </a>
        </article>
      </div>
      <p className="deck-note">Case files from production and side projects. Open one to see the flow.</p>
      <div className="deck-ctl">
        <button onClick={() => go(-1)} aria-label="Previous case file">‹</button>
        <span>
          {String(i + 1).padStart(2, "0")} / {String(systems.length).padStart(2, "0")}
        </span>
        <button onClick={() => go(1)} aria-label="Next case file">›</button>
      </div>
    </div>
  );
}

function Changelog() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const ask = (text: string) => {
    setQ(text);
    const words = text.toLowerCase().split(/\W+/).filter((w) => w.length > 2 && !["has", "does", "did", "the", "him", "his", "where", "what"].includes(w));
    const docs = [
      ...timeline.map((t) => ({ title: t.title, body: `${t.title} ${t.where} ${t.text ?? ""}` })),
      ...systems.map((s) => ({ title: s.title, body: `${s.title} ${s.where} ${s.text} ${s.tags.join(" ")}` })),
      { title: "Awards", body: "awards prizes first prize DBMS Project Exhibition winner CodeRelay certificate of appreciation" },
      { title: "Education", body: "study studied college university B.Tech Acropolis Institute Technology Research Indore" },
    ];
    const hits = docs.filter((d) => words.some((w) => d.body.toLowerCase().includes(w)));
    setAnswer(hits.length ? [...new Set(hits.map((h) => h.title))].slice(0, 4).join(" · ") : "Nothing in the changelog matches that. Try another word.");
  };
  return (
    <div className="changelog">
      <div className="cl-head">
        <h3>Ask my changelog</h3>
        <span>keyword search over this page's data · runs in your browser · no AI service</span>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. has he worked with Kafka?" aria-label="Ask my changelog" />
        <button type="submit">Search</button>
      </form>
      <div className="cl-chips">
        {["has he worked with Kafka?", "any awards?", "where did he study?", "does he build real-time apps?"].map((c) => (
          <button key={c} onClick={() => ask(c)}>{c}</button>
        ))}
      </div>
      {answer && <p className="cl-answer" aria-live="polite">→ {answer}</p>}
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${f.get("about")} (from your portfolio)`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")} · ${f.get("email")}`);
    location.href = `mailto:tanishqtiwari2020@gmail.com?subject=${subject}&body=${body}`;
  };
  return (
    <div className="contact-grid">
      <form className="letter" onSubmit={send}>
        <p className="to">TO: TANISHQ TIWARI · INDORE</p>
        <div className="two">
          <label>Name<input name="name" required placeholder="Your name" /></label>
          <label>Email<input name="email" type="email" required placeholder="you@company.com" /></label>
        </div>
        <label>About
          <select name="about"><option>A full-time role</option><option>An internship</option><option>A project</option><option>Just saying hi</option></select>
        </label>
        <label>Message<textarea name="message" required rows={4} placeholder="Tell me what you're building." /></label>
        <button type="submit" className="send">Send message →</button>
        <small>Opens your email app with the message filled in.</small>
      </form>
      <div>
        <div className="ports">
          {contact.map((c) => (
            <a key={c.name} className="port" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              onClick={c.copy ? (e) => { e.preventDefault(); navigator.clipboard?.writeText(c.value); setCopied(true); setTimeout(() => setCopied(false), 1500); } : undefined}>
              <small>{c.port}</small>
              <strong>{c.name === "Résumé" ? "Résumé" : c.name}</strong>
              <span>{c.copy && copied ? "copied" : c.value}</span>
            </a>
          ))}
        </div>
        <p className="clock">
          <span>Indore now {time.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" })}</span>
          <span>Indore, India</span>
        </p>
      </div>
    </div>
  );
}

function OffCall() {
  return (
    <section className="block off">
      <span className="kicker">/off-call · away from the keyboard</span>
      <h2>Off-call</h2>
      <div className="off-grid">
        {offCall.map(([t, d]) => (
          <div className="note" key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [theme, toggleTheme] = useTheme();
  const { progress, active } = useScrollState();
  const [filter, setFilter] = useState<"All" | Kind>("All");
  const [palette, setPalette] = useState(false);
  const [mode, setMode] = useState<"on" | "off">("on");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
      if (e.key === "Escape") setPalette(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const shown = systems.filter((s) => filter === "All" || s.kind === filter);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="nav">
        <a className="logo" href="#top" onClick={() => setMode("on")}>
          TANISHQ<b>/TIWARI</b>
        </a>
        <div className="seg" role="group" aria-label="Mode">
          <button aria-pressed={mode === "on"} onClick={() => setMode("on")}>On-call</button>
          <button aria-pressed={mode === "off"} onClick={() => setMode("off")}>Off-call</button>
        </div>
        <nav>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} data-active={active === s.id} onClick={() => setMode("on")}>{s.label}</a>
          ))}
          <a href={resumePdf} target="_blank" rel="noopener noreferrer">Résumé</a>
        </nav>
        <button className="kbd" onClick={() => setPalette(true)}>Search <kbd>Ctrl K</kbd></button>
        <button className="theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
        <a className="pill" href="#contact"><i /> Open to opportunities</a>
      </header>

      <main id="top">
        <section className="hero grid-bg">
          <div className="hero-copy">
            <span className="tag">Backend · Node.js · Kafka</span>
            <h1>
              {NAME[0]}
              <br />
              {NAME[1]}
              <i />
            </h1>
            <div className="stamp" aria-hidden><b>200</b><span>OK</span></div>
            <p className="lede">
              I build the <mark>integrations behind a voice-agent platform</mark> and the interfaces on top. Backend and
              systems, learned the hard way. Final-year CS student, Indore.
            </p>
            <div className="notes">
              <div className="note n1"><strong>11 APIs</strong><span>behind one inbound IVR</span></div>
              <div className="note n2"><strong>−29.9%</strong><span>prompt tokens across 17 agents</span></div>
              <div className="note n3"><strong>2,500+</strong><span>users on a campus portal</span></div>
            </div>
            <div className="cta">
              <a className="btn solid" href="#systems">Explore the systems →</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
          <Deck />
        </section>

        {mode === "off" ? (
          <OffCall />
        ) : (
          <>
            <div className="ribbon" aria-label="Stack">
              <div>
                {[...stack, ...stack].map((s, i) => (
                  <span key={i}>{s}<em>✦</em></span>
                ))}
              </div>
            </div>

            <section id="systems" className="block">
              <div className="head">
                <div>
                  <span className="kicker">/services · {systems.length} shipped</span>
                  <h2>Systems I've built</h2>
                </div>
                <p>Each card is a real system or project. Every box in the diagram is a step in how it works.</p>
              </div>
              <div className="filters" role="group" aria-label="Filter">
                {filters.map((f) => (
                  <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
                ))}
              </div>
              <div className="cards">
                {shown.map((s, n) => (
                  <article className="case" id={s.slug} key={s.slug}>
                    <div className="window">
                      <div className="chrome">
                        <i /><i /><i />
                        <span>prod · {s.slug}</span>
                        <em>traffic</em>
                      </div>
                      <Diagram system={s} />
                    </div>
                    <div className="body">
                      <p className="meta">
                        <span className="chip">{s.kind}</span> {s.where}
                        <b className="status">● {s.status}</b>
                      </p>
                      <h3>{s.title}</h3>
                      <p className="text">{s.text}</p>
                      <p className="tags">{s.tags.map((t) => <code key={t}>{t}</code>)}</p>
                      <div className="stats">
                        {s.stats.map(([big, small]) => (
                          <div key={small}><strong>{big}</strong><span>{small}</span></div>
                        ))}
                      </div>
                      <p className="foot">
                        {s.link ? <a href={s.link.href} target="_blank" rel="noopener noreferrer">{s.link.label} →</a> : <span />}
                        <b>{String(n + 1).padStart(2, "0")}</b>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="log" className="block">
              <div className="head">
                <div>
                  <span className="kicker">Line map · changelog</span>
                  <h2>The career line</h2>
                </div>
                <p>Work, projects and school on one line. The latest stop is at the top.</p>
              </div>
              <div className="metro">
                <div className="metro-bar"><span>Career line map</span><span>● you are here at the top</span></div>
                <ol>
                  {timeline.map((t) => (
                    <li key={t.title} className={`${t.big ? "big" : ""} ${t.here ? "here" : ""}`}>
                      <time><small>{t.when}</small>{t.year}</time>
                      <div>
                        <h3>{t.title}{t.here && <span className="you">● you are here</span>}</h3>
                        <p className="where">{t.where}</p>
                        {t.text && <p>{t.text}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
                <Changelog />
              </div>
            </section>

            <section id="contact" className="block">
              <span className="kicker">Contact · say hello</span>
              <h2>Open a connection</h2>
              <p className="sub">Hiring, a project, or just want to talk systems? Pick any channel.</p>
              <div className="contact-card grid-bg"><Contact /></div>
            </section>
          </>
        )}
      </main>

      <footer className="ft">
        <strong>TANISHQ<b>/TIWARI</b></strong>
        <span>© {new Date().getFullYear()} Tanishq Tiwari · Built by hand with React</span>
        <a href="#top">Back to top ↑</a>
      </footer>
      <Palette open={palette} onClose={() => setPalette(false)} />
    </>
  );
}
