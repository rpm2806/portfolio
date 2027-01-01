import { ArrowDown, ArrowUpRight, FileDown, Mail } from "lucide-react";
import Constellation from "@/components/Constellation";
import ContactForm from "@/components/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { Clock, Counter, Readouts } from "@/components/Live";
import MachineDiagram from "@/components/MachineDiagram";
import Nav from "@/components/Nav";
import { Cursor, Magnetic } from "@/components/Pointer";
import Preview from "@/components/projects/Preview";
import Stage from "@/components/stage/Stage";
import { mindset, resumes, roles } from "@/data/home";
import { profile } from "@/data/profile";
import { showcase } from "@/data/showcase";
import { clusters } from "@/data/stack";

const Lines = ({ of }: { of: string[] }) =>
  of.map((line) => (
    <span key={line} className="ln">
      <span>{line}</span>
    </span>
  ));

export default function HomePage() {
  const technologies = clusters.reduce((total, c) => total + c.items.length, 0);

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="curtain" aria-hidden="true">
        <span>Rupam Kumar</span>
        <i />
      </div>
      <Stage />
      <Cursor />
      <Nav />

      <main id="top">
        <section className="hero">
          <div className="hero-inner wrap">
            <p className="status">
              <i />
              Open to new roles
              <Clock />
            </p>
            <h1>
              <Lines of={["Engineering", "intelligence.", "Designing", "what's next."]} />
            </h1>
            <div className="hero-foot">
              <div>
                <p className="lede">
                  I&apos;m Rupam Kumar, an engineer exploring the intersection of Artificial Intelligence,
                  Data Science, and Industrial Technology.
                </p>
                <p className="fields">AI/ML Engineer · Data Science · Mechanical Engineering</p>
              </div>
              <p className="cta">
                <Magnetic>
                  <a className="solid" href="#projects">
                    Explore My Work
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="ghost" href="#contact">
                    Let&apos;s Connect
                  </a>
                </Magnetic>
              </p>
            </div>
          </div>
          <Readouts />
          <a href="#about" className="down" aria-label="Scroll to About">
            <ArrowDown size={20} />
          </a>
        </section>

        <section id="about" className="wrap about">
          <h2>I trained on machines. Now I build ones that learn.</h2>
          <div className="about-body">
            <p>
              I studied mechanical engineering at NIT Durgapur, where I learned to take a system apart, find
              what matters and ignore the noise.
            </p>
            <p>
              That habit is what pulled me into data and machine learning. I build models, retrieval systems
              and full-stack tools, and I care that they hold up when someone depends on them.
            </p>
            <dl className="facts">
              <div>
                <dt>Degree</dt>
                <dd>B.Tech Mechanical Engineering, NIT Durgapur, 2022 to 2026</dd>
              </div>
              <div>
                <dt>Interests</dt>
                <dd>AI, machine learning, data analytics and industrial automation</dd>
              </div>
              <div>
                <dt>Problem solving</dt>
                <dd>400+ DSA problems solved</dd>
              </div>
            </dl>
          </div>
          <dl className="stats">
            <div>
              <dd>
                <Counter to={showcase.length} />
              </dd>
              <dt>technical projects shown here</dt>
            </div>
            <div>
              <dd>
                <Counter to={100} suffix="K+" />
              </dd>
              <dt>records analysed as an intern</dt>
            </div>
            <div>
              <dd>
                <Counter to={technologies} />
              </dd>
              <dt>technologies used</dt>
            </div>
            <div>
              <dd>
                <Counter to={2} />
              </dd>
              <dt>industry roles since 2025</dt>
            </div>
          </dl>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          <div className="track">
            <div className="rail">
              <i data-draw />
            </div>
            <article>
              <div>
                <p className="when">May 2025 to Jul 2025</p>
                <h3>GPB Caliberidx Private Limited</h3>
                <p className="role">Data Analyst Intern. Gaya, Bihar</p>
                <ul>
                  <li>Developed 5 Power BI dashboards for 15+ stakeholders.</li>
                  <li>Analysed 100K+ records to trace revenue leakage and retention gaps.</li>
                  <li>Automated recurring reports with SQL and Python, saving 8+ hours a week.</li>
                </ul>
              </div>
              <div className="five" aria-hidden="true">
                {[62, 88, 46, 74, 96].map((height) => (
                  <i key={height} style={{ height: `${height}%` }} />
                ))}
              </div>
            </article>
            <article className="brief">
              <div>
                <p className="when">Sep 2026 to present</p>
                <h3>Reliance Industries Limited</h3>
                <p className="role">Graduate Engineer Trainee</p>
              </div>
            </article>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <h2>Projects you can touch</h2>
            <p className="sub">Every preview responds. Try them before you read the code.</p>
          </div>
          <div className="lab wrap">
            {showcase.map((p) => (
              <article key={p.id} id={p.id} className="bay">
                <div className="bay-text">
                  <p className="kind">{p.kind}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.facts.length > 0 && (
                    <ul>
                      {p.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  )}
                  <p className="tech">{p.tech.join(", ")}</p>
                  {(p.live || p.code) && (
                    <p className="go">
                      {p.live && (
                        <a className="solid" href={p.live} target="_blank" rel="noreferrer">
                          Open live app
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                      {p.code && (
                        <a className="ghost" href={p.code} target="_blank" rel="noreferrer">
                          <GithubIcon size={18} />
                          View code
                        </a>
                      )}
                    </p>
                  )}
                </div>
                <Preview id={p.id} />
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="wrap">
          <h2>Technology constellation</h2>
          <Constellation />
        </section>

        <section id="mindset">
          <div className="wrap">
            <h2 className="big" data-drift>
              <Lines of={["From rotating machinery", "to intelligent machines."]} />
            </h2>
            <MachineDiagram />
            <ul className="mind">
              {mindset.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="leadership">
          <div className="wrap">
            <h2>Achievements and leadership</h2>
          </div>
          <ol className="reel" tabIndex={0} aria-label="Leadership roles, scroll sideways">
            {roles.map((r) => (
              <li key={r.org}>
                <p className="when">{r.when}</p>
                <h3>{r.role}</h3>
                <p className="role">{r.org}</p>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="wrap">
          <h2 className="big">
            <Lines of={["Have an idea?", "Let's engineer it", "into reality."]} />
          </h2>
          <ul className="ways">
            <li>
              <a href={`mailto:${profile.email}`}>
                <Mail size={20} />
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon size={20} />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GithubIcon size={20} />
                GitHub
              </a>
            </li>
          </ul>
          <ContactForm />
          <div className="cv">
            <h3>Resumes by role</h3>
            <ul>
              {resumes.map(([label, file]) => (
                <li key={file}>
                  <a href={`/resumes/${file}`} download>
                    <FileDown size={18} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="last">
            I don&apos;t just understand engineering. I use intelligence and technology to redefine
            what&apos;s possible.
          </p>
        </section>
      </main>
    </>
  );
}
