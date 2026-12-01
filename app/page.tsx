import Experience from "@/components/Experience";
import Clock from "@/components/Clock";
import Counter from "@/components/Counter";
import {
  MAIN_GITHUB, certifications, contact, education, experience, headline, languages,
  numbers, projects, skillGroups, skills,
} from "@/lib/projects";
import { getRepos } from "@/lib/github";

const about =
  "I turn messy business data into reporting people trust and automation that saves them hours. Power BI models and month-end dashboards, data-quality checks that run themselves, ETL pipelines, and AI agents that answer KPI questions with the SQL to prove it.";

function fmtDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function Home() {
  const repos = await getRepos();
  const year = new Date().getFullYear();
  const featured = new Set(projects.map((p) => `${p.owner}/${p.repo}`.toLowerCase()));

  return (
    <Experience>
      <header className="nav">
        <a href="#top" className="logo">HA<sup>©</sup></a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="mono dim nav-time">Siegen <Clock /></span>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="hero" data-section="hero">
          <p className="mono hero-tag reveal">
            <span className="dot" /> M.Sc. CS @ Universität Siegen · open to working-student roles
          </p>
          <h1 className="hero-title">
            <span className="line"><span>Hareem</span></span>
            <span className="line"><span><em>Akram</em></span></span>
          </h1>
          <div className="hero-foot">
            <p className="hero-lede reveal">
              Reporting, data &amp; process automation. I build the dashboards, pipelines and AI
              agents that turn raw numbers into <em>decisions</em>.
            </p>
            <p className="mono dim hero-role reveal">{headline}</p>
            <a href="#work" className="mono scroll-cue">Scroll ↓</a>
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <span key={k}>
                {skills.map((s) => (
                  <span key={s + k}>{s}<i>✦</i></span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="about" data-section="about">
          <p className="mono label reveal">(01) About</p>
          <p className="about-text reveal words">
            {about.split(" ").map((w, i) => (
              <span key={i} style={{ ["--i" as string]: i }}>{w} </span>
            ))}
          </p>
          <div className="skill-grid">
            {skillGroups.map((g, i) => (
              <div key={g.name} className="skill-card tilt reveal" style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="mono dim">{pad(i + 1)}</span>
                <h3>{g.name}</h3>
                <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* NUMBERS */}
        <section className="numbers" data-section="about">
          {numbers.map((n, i) => (
            <div key={n.label} className="number reveal" style={{ ["--d" as string]: `${i * 100}ms` }}>
              <Counter value={n.value} suffix={n.suffix} />
              <p className="dim">{n.label}</p>
            </div>
          ))}
        </section>

        {/* WORK */}
        <section id="work" className="work" data-section="work">
          <div className="work-head">
            <p className="mono label reveal">(02) Selected work</p>
            <h2 className="section-title reveal">Things I&apos;ve <em>shipped</em></h2>
          </div>

          {projects.map((p, i) => (
            <article
              key={p.slug}
              className="project"
              data-project={i}
              style={{ ["--accent" as string]: p.palette[0], ["--accent2" as string]: p.palette[1] }}
            >
              <span className="ghost-num" data-speed="0.25" aria-hidden>{pad(i + 1)}</span>
              <div className="project-meta mono reveal">
                <span className="project-index">{pad(i + 1)} / {pad(projects.length)}</span>
                <span className="dim">{p.year}</span>
              </div>
              <p className="mono kicker reveal">{p.kicker}</p>
              <h3 className="project-title reveal">{p.title}</h3>
              <p className="project-summary reveal">{p.summary}</p>
              <div className="case tilt reveal">
                <dl className="project-stats">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="mono dim">{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="project-highlights">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="chips">
                  {p.stack.map((s) => <span key={s} className="chip mono">{s}</span>)}
                </div>
              </div>
              <a
                className="project-link reveal"
                href={`https://github.com/${p.owner}/${p.repo}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>View the code</span>
                <span className="mono">{p.owner}/{p.repo}</span>
                <span className="arrow">↗</span>
              </a>
            </article>
          ))}
        </section>

        {/* JOURNEY */}
        <section id="journey" className="journey" data-section="journey">
          <p className="mono label reveal">(03) Journey</p>
          <h2 className="section-title reveal">Experience &amp; <em>education</em></h2>

          <div className="timeline">
            {experience.map((e) => (
              <div key={e.org} className="tl-row reveal">
                <span className="mono dim tl-when">{e.when}</span>
                <div>
                  <p className="mono kicker">Experience · {e.place}</p>
                  <h3>{e.role}</h3>
                  <p className="tl-org">{e.org}</p>
                  <ul className="tl-points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            ))}
            {education.map((e) => (
              <div key={e.title} className="tl-row reveal">
                <span className="mono dim tl-when">{e.when}</span>
                <div>
                  <p className="mono kicker">Education</p>
                  <h3>{e.title}</h3>
                  <p className="tl-org">{e.org}</p>
                  <p className="dim">{e.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="journey-grid">
            <div className="panel tilt reveal">
              <p className="mono dim">Certifications</p>
              <ul className="cert-list">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <div className="panel tilt reveal" style={{ ["--d" as string]: "120ms" }}>
              <p className="mono dim">Languages</p>
              <ul className="lang-list">
                {languages.map((l) => (
                  <li key={l.name}><span>{l.name}</span><span className="mono dim">{l.level}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* INDEX (live from GitHub) */}
        <section id="index" className="index" data-section="journey">
          <p className="mono label reveal">(04) Index · live from GitHub</p>
          <h2 className="section-title reveal">All <em>repositories</em></h2>
          <ul className="repo-list">
            {repos.map((r, i) => {
              const star = featured.has(`${r.owner.login}/${r.name}`.toLowerCase());
              return (
                <li key={r.html_url} className="reveal" style={{ ["--d" as string]: `${i * 50}ms` }}>
                  <a href={r.html_url} target="_blank" rel="noreferrer">
                    <span className="mono dim">{pad(i + 1)}</span>
                    <span className="repo-name">{r.name.replace(/[-_]/g, " ")}{star && <sup className="mono">featured</sup>}</span>
                    <span className="mono dim repo-lang">{r.language ?? ""}</span>
                    <span className="mono dim repo-date">{fmtDate(r.pushed_at)}</span>
                    <span className="arrow">↗</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact" data-section="contact">
          <p className="mono label reveal">(05) Contact</p>
          <h2 className="contact-title reveal">
            Let&apos;s build<br />something <em>intelligent.</em>
          </h2>
          <a className="contact-mail reveal" href={`mailto:${contact.email}`}>{contact.email}</a>
          <p className="mono dim reveal">{contact.location} · {contact.relocate}</p>
          <div className="contact-links reveal">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="pill">LinkedIn ↗</a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="pill">GitHub ↗</a>
            <a href={`mailto:${contact.email}`} className="pill solid">Email me</a>
          </div>
        </section>
      </main>

      <footer className="footer mono dim">
        <span>© {year} Hareem Akram</span>
        <span>Built with Next.js &amp; three.js · github.com/{MAIN_GITHUB}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </Experience>
  );
}
