import {
  profile,
  stats,
  skills,
  projects,
  experience,
  education,
  certifications,
  publications,
} from "@/data/profile";
import { ThemeToggle, MobileMenu, Reveal, Typing } from "./client";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PinIcon,
  ExternalIcon,
  ArrowIcon,
  GroupIcon,
} from "./icons";

const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#stack", label: "Stack" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#formacao", label: "Formação" },
  { href: "#contato", label: "Contato" },
];

function SectionTitle({ kicker, title, children }) {
  return (
    <header className="section-head" data-reveal>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </header>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <Reveal />
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#inicio" className="logo" aria-label="Início">
            <span className="logo-mark">WB</span>
            <span className="logo-text">weslley<span className="accent">.dev</span></span>
          </a>
          <nav className="nav" aria-label="Seções">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="topbar-actions">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon width={18} height={18} />
            </a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon width={18} height={18} />
            </a>
            <ThemeToggle />
            <MobileMenu links={nav} />
          </div>
        </div>
      </header>

      <main id="inicio">
        {/* Apresentação */}
        <section className="hero container">
          <div className="hero-text" data-reveal>
            <span className="status">
              <span className="dot" /> Aberto a vagas de desenvolvimento, freelas e docência
            </span>
            <h1>
              Olá, eu sou <span className="gradient">{profile.shortName}</span>
            </h1>
            <p className="hero-role">
              <Typing words={[profile.role, profile.secondRole, "Front-end com React", "APIs REST e Python"]} />
            </p>
            <p className="hero-lead">
              Desenvolvo aplicações web do front-end ao back-end e ensino tecnologia no Amazonas. Especialista em
              Desenvolvimento Web Full Stack pela Web Academy (UFAM/ICOMP).
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#projetos">
                Ver projetos <ArrowIcon width={18} height={18} />
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon width={18} height={18} /> GitHub
              </a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon width={18} height={18} /> LinkedIn
              </a>
            </div>
            <p className="hero-meta">
              <PinIcon width={16} height={16} /> {profile.location}
            </p>
          </div>

          <div className="hero-card" data-reveal>
            <div className="code-window">
              <div className="code-bar">
                <span />
                <span />
                <span />
                <em>weslley.js</em>
              </div>
              <pre className="code">
                <code>
                  <span className="c-key">const</span> <span className="c-var">dev</span> = {"{"}
                  {"\n"}  nome: <span className="c-str">&quot;Weslley Cosmo Barbosa&quot;</span>,
                  {"\n"}  cargo: <span className="c-str">&quot;Full Stack Developer&quot;</span>,
                  {"\n"}  local: <span className="c-str">&quot;Autazes - AM&quot;</span>,
                  {"\n"}  stack: [
                  {profile.headlineStack.map((s, i) => (
                    <span key={s}>
                      {i % 3 === 0 ? "\n    " : " "}
                      <span className="c-str">&quot;{s}&quot;</span>
                      {i < profile.headlineStack.length - 1 ? "," : ""}
                    </span>
                  ))}
                  {"\n"}  ],
                  {"\n"}  ensina: <span className="c-str">&quot;Programação, Dados e IA&quot;</span>,
                  {"\n"}  disponivel: <span className="c-bool">true</span>,
                  {"\n"}{"}"};
                </code>
              </pre>
            </div>
          </div>
        </section>

        <section className="container stats" aria-label="Destaques">
          {stats.map((s) => (
            <div className="stat" key={s.label} data-reveal>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        {/* Sobre */}
        <section id="sobre" className="section container">
          <SectionTitle kicker="01 · Sobre" title="Código e sala de aula" />
          <div className="about">
            <div className="about-text" data-reveal>
              {profile.summary.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <aside className="about-side" data-reveal>
              <h3>Perfil</h3>
              <ul className="checklist">
                {profile.traits.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <h3>Idiomas</h3>
              <ul className="langs">
                {profile.languages.map((l) => (
                  <li key={l.name}>
                    <span>{l.name}</span>
                    <em>{l.level}</em>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="section container">
          <SectionTitle kicker="02 · Stack" title="Tecnologias e competências">
            Ferramentas que uso no desenvolvimento e que ensino em sala de aula.
          </SectionTitle>
          <div className="skills">
            {skills.map((g) => (
              <article className="card skill-card" key={g.group} data-reveal>
                <div className="skill-head">
                  <span className="skill-icon">
                    <GroupIcon name={g.icon} />
                  </span>
                  <h3>{g.group}</h3>
                </div>
                <ul className="chips">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="section container">
          <SectionTitle kicker="03 · Projetos" title="Projetos e experiência prática">
            Aplicações publicadas e trabalhos práticos da minha formação full stack.
          </SectionTitle>
          <div className="projects">
            {projects.map((p) => (
              <article className={`card project ${p.featured ? "featured" : ""}`} key={p.title} data-reveal>
                {p.featured && (
                  <div className="project-preview" aria-hidden="true">
                    <div className="mini-browser">
                      <div className="mini-bar">
                        <span />
                        <span />
                        <span />
                        <em>{p.live?.replace("https://", "")}</em>
                      </div>
                      <div className="mini-body">
                        <div className="mini-nav" />
                        <div className="mini-grid">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div className="project-body">
                  <span className="project-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="chips small">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {(p.live || p.repo) && (
                    <div className="project-links">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-strong">
                          <ExternalIcon width={16} height={16} /> Ver online
                        </a>
                      )}
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noopener noreferrer">
                          <GithubIcon width={16} height={16} /> Código
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="more" data-reveal>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon width={18} height={18} /> Mais repositórios no GitHub
            </a>
          </div>
        </section>

        {/* Experiência */}
        <section id="experiencia" className="section container">
          <SectionTitle kicker="04 · Experiência" title="Trajetória profissional" />
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.org} data-reveal>
                <div className="tl-dot" />
                <div className="card tl-card">
                  <div className="tl-top">
                    <h3>{e.role}</h3>
                    <div className="tl-badges">
                      <span className="badge">{e.type}</span>
                      {e.period && <span className="badge badge-accent">{e.period}</span>}
                    </div>
                  </div>
                  <p className="tl-org">{e.org}</p>
                  <ul>
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="note" data-reveal>
            Outras experiências: atendimento administrativo, vendas, gestão e suporte em tecnologia em empresas do
            comércio, escolas e cursos.
          </p>
        </section>

        {/* Formação */}
        <section id="formacao" className="section container">
          <SectionTitle kicker="05 · Formação" title="Formação acadêmica e certificações" />
          <div className="edu">
            {education.map((ed) => (
              <article className="card edu-card" key={ed.title} data-reveal>
                <span className={`edu-status ${ed.status === "Cursando" ? "ongoing" : ""}`}>{ed.status}</span>
                <h3>{ed.title}</h3>
                <p>{ed.org}</p>
              </article>
            ))}
          </div>

          <div className="certs">
            {certifications.map((c) => (
              <div className="card cert-card" key={c.group} data-reveal>
                <h3>{c.group}</h3>
                <ul>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pubs" data-reveal>
            <h3>Publicações</h3>
            <ul>
              {publications.map((p) => (
                <li key={p.title}>
                  <span>{p.title}</span>
                  <em>{p.venue}</em>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="section container">
          <div className="contact card" data-reveal>
            <span className="kicker">06 · Contato</span>
            <h2>Vamos construir algo juntos?</h2>
            <p>
              Estou disponível para vagas de desenvolvimento (inclusive remotas), projetos freelance e docência em
              tecnologia. Me chame pelo e-mail ou pelo LinkedIn.
            </p>
            <div className="hero-cta center">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <MailIcon width={18} height={18} /> {profile.email}
              </a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon width={18} height={18} /> LinkedIn
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon width={18} height={18} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {year} {profile.name}
          </span>
          <span className="muted">Feito com Next.js · Publicado no Vercel</span>
        </div>
      </footer>
    </>
  );
}
