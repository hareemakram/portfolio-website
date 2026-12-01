import Experience from "@/components/Experience";
import Clock from "@/components/Clock";
import { GITHUB_USER, projects, skills } from "@/lib/projects";
import { getRepos } from "@/lib/github";

const about =
  "I build systems that move data from messy to meaningful. Pipelines that land clean features in the warehouse, models that see and read, and full-stack products that put that intelligence in front of real people.";

function fmtDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default async function Home() {
  const repos = await getRepos();
  const byName = new Map(repos.map((r) => [r.name, r]));
  const year = new Date().getFullYear();

  return (
    <Experience>
      <header className="nav">
        <a href="#top" className="logo">HA<sup>©</sup></a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#index">Index</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="mono dim"><Clock /> local</span>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="hero" data-section="hero">
          <p className="mono hero-tag reveal">
            <span className="dot" /> Data &amp; ML Engineer · Python · AI products
          </p>
          <h1 className="hero-title">
            <span className="line"><span>Hareem</span></span>
            <span className="line"><span><em>Akram</em></span></span>
          </h1>
          <div className="hero-foot">
            <p className="hero-lede reveal">
              Turning raw data into products that <em>think</em>: pipelines, models and the
              interfaces around them.
            </p>
            <a href="#work" className="mono scroll-cue">Scroll to explore ↓</a>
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
          <div className="about-grid">
            {[
              ["Data engineering", "Ingestion, cleaning, warehousing and feature pipelines on Snowflake and Postgres."],
              ["Machine learning", "CNNs, CLIP, transformer NLP, embeddings and forecasting, from notebook to API."],
              ["Full-stack AI", "Next.js front ends on FastAPI back ends, with workers, sockets and LLMs."],
            ].map(([h, b], i) => (
              <div key={h} className="about-card reveal" style={{ ["--d" as string]: `${i * 120}ms` }}>
                <span className="mono dim">0{i + 1}</span>
                <h3>{h}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="work" data-section="work">
          <div className="work-head">
            <p className="mono label reveal">(02) Selected work</p>
            <h2 className="section-title reveal">Things I&apos;ve <em>shipped</em></h2>
          </div>

          {projects.map((p, i) => {
            const live = byName.get(p.repo);
            return (
              <article
                key={p.slug}
                className="project"
                data-project={i}
                style={{ ["--accent" as string]: p.palette[0], ["--accent2" as string]: p.palette[1] }}
              >
                <div className="project-index mono reveal">
                  {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </div>
                <p className="mono kicker reveal">{p.kicker}</p>
                <h3 className="project-title reveal">{p.title}</h3>
                <p className="project-summary reveal">{p.summary}</p>
                <ul className="project-highlights reveal">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <dl className="project-stats reveal">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="mono dim">{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="chips reveal">
                  {p.stack.map((s) => <span key={s} className="chip mono">{s}</span>)}
                </div>
                <a
                  className="project-link reveal"
                  href={`https://github.com/${GITHUB_USER}/${p.repo}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>View on GitHub</span>
                  <span className="mono dim">
                    {live?.language ?? ""}{live ? ` · updated ${fmtDate(live.pushed_at)}` : ""}
                  </span>
                  <span className="arrow">↗</span>
                </a>
              </article>
            );
          })}
        </section>

        {/* INDEX (live from GitHub) */}
        <section id="index" className="index" data-section="about">
          <p className="mono label reveal">(03) Index · live from GitHub</p>
          <h2 className="section-title reveal">All <em>repositories</em></h2>
          <ul className="repo-list">
            {(repos.length ? repos : projects.map((p) => ({ name: p.repo, html_url: `https://github.com/${GITHUB_USER}/${p.repo}`, language: null, pushed_at: "", stargazers_count: 0, description: null, fork: false }))).map((r, i) => (
              <li key={r.name} className="reveal" style={{ ["--d" as string]: `${i * 60}ms` }}>
                <a href={r.html_url} target="_blank" rel="noreferrer">
                  <span className="mono dim">{String(i + 1).padStart(2, "0")}</span>
                  <span className="repo-name">{r.name.replace(/-/g, " ")}</span>
                  <span className="mono dim repo-lang">{r.language ?? ""}</span>
                  <span className="mono dim repo-date">{fmtDate(r.pushed_at)}</span>
                  <span className="arrow">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact" data-section="contact">
          <p className="mono label reveal">(04) Contact</p>
          <h2 className="contact-title reveal">
            Let&apos;s build<br />something <em>intelligent.</em>
          </h2>
          <div className="contact-links reveal">
            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" className="pill">
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer mono dim">
        <span>© {year} Hareem Akram</span>
        <span>Built with Next.js &amp; three.js</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </Experience>
  );
}
