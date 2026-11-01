
import { useState } from "react";
import {
  Sun,
  Moon,
  ArrowUpRight,
  Code2,
  Mail,
  Sparkles,
  Send,
  ExternalLink,
} from "lucide-react";
import "./App.css";

const projects = [
  {
    name: "Zenith",
    category: "PRODUCTIVITY PLATFORM",
    description:
      "A personal productivity platform designed to help users organise tasks, build habits and manage their goals in one focused workspace.",
    tags: ["React", "JavaScript", "Python", "Flask", "SQLite"],
    color: "green",
    github: "https://github.com/Serenehue/zenith-lite",
    demo: "https://overwhelm-alpha.vercel.app/",
  },
  {
    name: "BookNest",
    category: "PERSONAL PROJECT",
    description:
      "A reading-focused digital experience exploring a more enjoyable way to discover, organise and keep track of books.",
    tags: ["React", "JavaScript", "CSS"],
    color: "terracotta",
    github: "",
    demo: "",
  },
];

const skills = [
  {
    title: "FRONTEND",
    items: ["React", "JavaScript", "HTML", "CSS", "Vite"],
  },
  {
    title: "BACKEND",
    items: ["Python", "Flask", "Java", "SQLite"],
  },
  {
    title: "TOOLS",
    items: ["Git", "GitHub", "VS Code", "Figma"],
  },
  {
    title: "CURRENTLY LEARNING",
    items: ["Data Structures", "Algorithms", "Advanced Java"],
  },
];

const certificates = [
  {
    name: "CS50x: Introduction to Computer Science",
    provider: "HARVARD UNIVERSITY · EDX",
    description:
      "An introduction to computer science covering algorithms, programming fundamentals, data structures and software development.",
    color: "red",
    year: "2025",
  },
  {
    name: "Introduction to Python",
    provider: "GOOGLE",
    description:
      "A foundation in Python programming, covering syntax, data types, control flow and practical programming concepts.",
    color: "blue",
    year: "2026",
  },
];

function App() {
  const [theme, setTheme] = useState("dark");

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className={`portfolio ${theme}`}>

      {/* Animated star background */}
      <div className="starfield" aria-hidden="true">
        {Array.from({ length: 90 }, (_, i) => (
          <span
            className="star"
            key={i}
            style={{
              left: `${(i * 47 + 13) % 100}%`,
              top: `${(i * 71 + 9) % 100}%`,
              animationDelay: `${(i % 9) * 0.45}s`,
              animationDuration: `${3 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand">
          Swetha Satheesh
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            aria-label="Switch colour theme"
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>

          <a href="#contact" className="say-hello">
            Say hello <ArrowUpRight size={13} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <span className="hero-eyebrow">
          ✳ &nbsp; PORTFOLIO 2026 &nbsp; ✳
        </span>

        <h1>
          Hello, I'm
          <br />
          <span>Swetha Satheesh.</span>
        </h1>

        <p>
          A full-stack developer and UX enthusiast who
          believes software should feel as good as it works.
          I craft thoughtful interfaces and build the systems
          that power them.
        </p>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>

        <div className="hero-moon">☾</div>
      </section>

      {/* About */}
      <section className="about-section section" id="about">
        <div className="section-intro">
          <span className="eyebrow">01 — ABOUT</span>

          <h2>
            Building with
            <br />
            <em>curiosity and care.</em>
          </h2>
        </div>

        <div className="about-details">
          <p>
            I'm a Computer Science and Engineering student
            passionate about software development, thoughtful
            design and solving problems through technology.
            I enjoy bringing ideas to life, from designing
            interfaces to developing the systems behind them.
          </p>

          <p>
            Currently exploring full-stack development,
            data structures and algorithms, and building
            projects that combine creativity with technology.
          </p>

          <div className="interest-tags">
            <span>✧ &nbsp; Code that matters</span>
            <span>☾ &nbsp; Moon gazer</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <strong>02</strong>
            <span>PERSONAL PROJECTS</span>
          </div>

          <div className="stat-card">
            <strong>02</strong>
            <span>CERTIFICATIONS</span>
          </div>

          <div className="stat-card">
            <strong>∞</strong>
            <span>THINGS TO LEARN</span>
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="work-section section" id="work">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">02 — SELECTED WORK</span>
            <h2>Things I've <em>built.</em></h2>
          </div>

          <span className="year-label">2025 — 2026</span>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-row" key={project.name}>
              <div className={`project-preview ${project.color}`}>
                <span className="preview-plus">✧</span>
                <span className="preview-name">
                  {project.name === "Zenith" ? "zenith." : "booknest."}
                </span>
                <span className="preview-index">
                  0{index + 1}
                </span>
              </div>

              <div className="project-description">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Code2 size={13} /> Source code
                    </a>
                  )}

                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={13} /> Live demo
                    </a>
                  )}

                  {!project.demo && (
                    <span>Currently in development</span>
                  )}
                </div>
              </div>

              <a
                className="project-arrow"
                href={project.demo || "#work"}
                target={project.demo ? "_blank" : undefined}
                rel={project.demo ? "noreferrer" : undefined}
                aria-label={`View ${project.name}`}
              >
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="skills-section section" id="skills">
        <span className="eyebrow">03 — TOOLKIT</span>
        <h2>Skills & <em>tools.</em></h2>

        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-column" key={group.title}>
              <h3>{group.title}</h3>

              {group.items.map((skill) => (
                <div className="skill-entry" key={skill}>
                  <span>{skill}</span>
                  <span>✳</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Celestial quote */}
      <section className="quote-section">
        <span className="quote-moon">☾</span>

        <p>
          "The sky is full of stars,
          <br />
          and the moon is full of dreams."
        </p>

        <span className="quote-moon right">☽</span>
      </section>

      {/* Certifications */}
      <section
        className="certifications-section section"
        id="certifications"
      >
        <span className="eyebrow">04 — CERTIFICATIONS</span>
        <h2><em>Credentials.</em></h2>

        <div className="certificate-list">
          {certificates.map((certificate, index) => (
            <article className="certificate-row" key={certificate.name}>
              <div className={`certificate-art ${certificate.color}`}>
                <Sparkles size={21} />
                <span>{certificate.provider.split(" · ")[0]}</span>
                <small>CERTIFICATE</small>
              </div>

              <div className="certificate-info">
                <span className="certificate-provider">
                  {certificate.provider}
                </span>

                <h3>{certificate.name}</h3>

                <p>{certificate.description}</p>

                <span className="certificate-year">
                  Issued {certificate.year}
                </span>
              </div>

              <span className="certificate-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section section" id="contact">
        <div className="contact-copy">
          <span className="eyebrow">05 — CONTACT</span>

          <h2>
            Let's make something
            <br />
            <em>together.</em>
          </h2>

          <p>
            I'm always open to conversations about technology,
            creative ideas and opportunities to collaborate.
            Whether you have a project in mind or simply want
            to connect, I'd love to hear from you.
          </p>

          <a
            href="https://github.com/Serenehue"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <Code2 size={15} /> GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              NAME
              <input name="name" placeholder="Your name" required />
            </label>

            <label>
              EMAIL
              <input
                name="email"
                type="email"
                placeholder="Your email"
                required
              />
            </label>
          </div>

          <label>
            MESSAGE
            <textarea
              name="message"
              placeholder="Tell me what's on your mind..."
              rows="5"
              required
            />
          </label>

          <button type="submit" className="send-button">
            Send message <Send size={14} />
          </button>

          <span className="form-note">
            Opens your email application to send the message.
          </span>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-brand">
          Swetha Satheesh<span>.</span>
        </a>

        <span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>

      <a href="#home" className="floating-moon" aria-label="Back to top">
        ☾
      </a>
    </main>
  );
}

export default App;
