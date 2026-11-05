
import { useState } from "react";
import {
  Sun,
  Moon,
  ArrowUpRight,
  Code2,
  Sparkles,
  Send,
  ExternalLink,
} from "lucide-react";
import "./App.css";

// ============================================
// PROJECTS
// ============================================

const projects = [
  {
    name: "Zenith",
    category: "PRODUCTIVITY PLATFORM",
    description:
      "A personal productivity platform designed to help users organise tasks, build habits and manage their goals in one focused workspace.",
    tags: ["React", "JavaScript", "Python", "Flask", "SQLite"],
    color: "green",
    github: "https://github.com/Serenehue/zenith-lite",
    demo: "https://zenith-2-0.onrender.com",
  },
  {
    name: "BookNest",
    category: "PERSONAL PROJECT",
    description:
      "A reading-focused digital experience exploring a more enjoyable way to discover, organise and keep track of books.",
    tags: ["React", "JavaScript", "CSS"],
    color: "terracotta",
    github: "https://github.com/Serenehue/Booknest",
    demo: "",
  },
  {
    name: "PACE",
    category: "PERSONAL STUDENT DASHBOARD",
    description:
      "A personalized academic dashboard designed to help students manage their academic journey. Track semester performance, monitor attendance, maintain historical results and organize weekly class schedules in one workspace.",
    tags: [
      "Python",
      "Flask",
      "SQLite",
      "SQLAlchemy",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    color: "pace",
    github: "https://github.com/Serenehue/PACE",
    demo: "https://pace-aasp.onrender.com",
  },
];

// ============================================
// SKILLS
// ============================================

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

// ============================================
// CERTIFICATIONS
// ============================================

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

// ============================================
// ZENITH PREVIEW
// ============================================

function ZenithPreview() {
  return (
    <div className="zenith-mockup">
      <div className="mock-sidebar">
        <span className="mock-brand">zenith.</span>
        <span className="mock-nav active">Overview</span>
        <span className="mock-nav">My tasks</span>
        <span className="mock-nav">Habits</span>
        <span className="mock-nav">Projects</span>
      </div>

      <div className="mock-main">
        <div className="mock-topline">
          <span>YOUR WORKSPACE</span>
          <span>✧</span>
        </div>

        <h4>Good morning!</h4>
        <p className="mock-subtitle">
          Here's your daily overview.
        </p>

        <div className="mock-progress-card">
          <div>
            <span>Daily progress</span>
            <strong>75%</strong>
          </div>

          <div className="mock-progress-track">
            <span />
          </div>

          <small>You're doing great today.</small>
        </div>

        <div className="mock-task-heading">
          Today's tasks
        </div>

        <div className="mock-task">
          <span className="mock-check">✓</span>
          <span>Study session</span>
          <small>Done</small>
        </div>

        <div className="mock-task">
          <span className="mock-empty-check" />
          <span>Work on project</span>
          <small>To do</small>
        </div>
      </div>
    </div>
  );
}

// ============================================
// BOOKNEST PREVIEW
// ============================================

function BookNestPreview() {
  return (
    <div className="booknest-mockup">
      <div className="booknest-heading">
        <div>
          <span className="booknest-label">
            YOUR READING CORNER
          </span>

          <h4>
            booknest<span>.</span>
          </h4>
        </div>

        <span className="booknest-sparkle">✳</span>
      </div>

      <p className="booknest-subtitle">
        A little world between the pages.
      </p>

      <div className="book-shelf">
        <div className="mock-book book-one">
          <span>
            THE<br />
            ART OF<br />
            SLOW LIVING
          </span>
        </div>

        <div className="mock-book book-two">
          <span>
            THE<br />
            MIDNIGHT<br />
            LIBRARY
          </span>
        </div>

        <div className="mock-book book-three">
          <span>
            ATOMIC<br />
            HABITS
          </span>
        </div>
      </div>

      <div className="booknest-progress">
        <div>
          <span>YOUR READING JOURNEY</span>
          <strong>68%</strong>
        </div>

        <div className="booknest-track">
          <span />
        </div>
      </div>
    </div>
  );
}

// ============================================
// PACE PREVIEW
// ============================================

function PacePreview() {
  return (
    <div className="pace-mockup">
      <div className="pace-mock-header">
        <div>
          <span className="pace-mock-label">
            YOUR STUDENT WORKSPACE
          </span>

          <h4>
            PACE<span>.</span>
          </h4>
        </div>

        <span>✦</span>
      </div>

      <p className="pace-mock-subtitle">
        Make every semester count.
      </p>

      <div className="pace-mock-stats">
        <div>
          <small>SEMESTER</small>
          <strong>03</strong>
        </div>

        <div>
          <small>CGPA</small>
          <strong>6.89</strong>
        </div>

        <div>
          <small>ATTENDANCE</small>
          <strong>92%</strong>
        </div>
      </div>

      <div className="pace-mock-bottom">
        <span>✧ YOUR WEEKLY PLANNER</span>

        <div className="pace-mock-days">
          <span>MON</span>
          <span>TUE</span>
          <span>WED</span>
          <span>THU</span>
          <span>FRI</span>
        </div>

        <div className="pace-mock-schedule">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

// ============================================
// PROJECT PREVIEW ROUTER
// ============================================

function ProjectPreview({ project }) {
  switch (project.name) {
    case "Zenith":
      return <ZenithPreview />;

    case "BookNest":
      return <BookNestPreview />;

    case "PACE":
      return <PacePreview />;

    default:
      return null;
  }
}

// ============================================
// MAIN APP
// ============================================

function App() {
  const [theme, setTheme] = useState("dark");

  // ==========================================
  // CONTACT FORM
  // ==========================================

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

   window.location.href =
  `mailto:swethasatheesh@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className={`portfolio ${theme}`}>

      {/* =====================================
          FLOATING CLOUDS
      ====================================== */}

      <div className="cloud-layer" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span
            className={`floating-cloud cloud-${i + 1}`}
            key={i}
          />
        ))}
      </div>


      {/* =====================================
          ANIMATED STAR BACKGROUND
      ====================================== */}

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


      {/* =====================================
          NAVIGATION
      ====================================== */}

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


      {/* =====================================
          HERO
      ====================================== */}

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


      {/* =====================================
          ABOUT
      ====================================== */}

      <section
        className="about-section section"
        id="about"
      >

        <div className="section-intro">
          <span className="eyebrow">
            01 — ABOUT
          </span>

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
            I enjoy taking ideas from concept to implementation,
            exploring new technologies and building projects that
            combine thoughtful design with practical functionality.
            Currently, I'm strengthening my knowledge of full-stack
            development, Java, Python and data structures.
          </p>

          <div className="interest-tags">
            <span>✧ &nbsp; Code that matters</span>
            <span>☾ &nbsp; Moon gazer</span>
          </div>

        </div>


        {/* UPDATED PROJECT COUNT */}

        <div className="stats-grid">

          <div className="stat-card">
            <strong>03</strong>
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


      {/* =====================================
          SELECTED WORK / PROJECTS
      ====================================== */}

      <section
        className="work-section section"
        id="work"
      >

        <div className="section-title-row">

          <div>
            <span className="eyebrow">
              02 — SELECTED WORK
            </span>

            <h2>
              Things I've <em>built.</em>
            </h2>
          </div>

          <span className="year-label">
            2025 — 2026
          </span>

        </div>


        <div className="project-list">

          {projects.map((project, index) => (

            <article
              className="project-row"
              key={project.name}
            >

              {/* PROJECT PREVIEW */}

              <div
                className={`project-preview ${project.color}`}
              >

                <ProjectPreview project={project} />

                <span className="preview-index">
                  0{index + 1}
                </span>

              </div>


              {/* PROJECT DESCRIPTION */}

              <div className="project-description">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>


                {/* TECHNOLOGY TAGS */}

                <div className="project-tags">

                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}

                </div>


                {/* PROJECT LINKS */}

                <div className="project-actions">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Code2 size={13} />
                      Source code
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={13} />
                      Live demo
                    </a>
                  )}

                  {!project.demo && (
                    <span>Currently in development</span>
                  )}

                </div>

              </div>


              {/* PROJECT ARROW */}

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


      {/* =====================================
          SKILLS
      ====================================== */}

      <section
        className="skills-section section"
        id="skills"
      >

        <span className="eyebrow">
          03 — TOOLKIT
        </span>

        <h2>
          Skills & <em>tools.</em>
        </h2>


        <div className="skills-grid">

          {skills.map((group) => (

            <div
              className="skill-column"
              key={group.title}
            >

              <h3>{group.title}</h3>

              {group.items.map((skill) => (

                <div
                  className="skill-entry"
                  key={skill}
                >
                  <span>{skill}</span>
                  <span>✳</span>
                </div>

              ))}

            </div>

          ))}

        </div>

      </section>


      {/* =====================================
          CELESTIAL QUOTE
      ====================================== */}

      <section className="quote-section">

        <span className="quote-moon">☾</span>

        <p>
          "The sky is full of stars,
          <br />
          and the moon is full of dreams."
        </p>

        <span className="quote-moon right">
          ☽
        </span>

      </section>


      {/* =====================================
          CERTIFICATIONS
      ====================================== */}

      <section
        className="certifications-section section"
        id="certifications"
      >

        <span className="eyebrow">
          04 — CERTIFICATIONS
        </span>

        <h2>
          <em>Credentials.</em>
        </h2>


        <div className="certificate-list">

          {certificates.map((certificate, index) => (

            <article
              className="certificate-row"
              key={certificate.name}
            >

              {/* CERTIFICATE ART */}

              <div
                className={`certificate-art ${certificate.color}`}
              >

                <div className="certificate-inner">

                  <span className="certificate-kicker">
                    CERTIFICATE OF COMPLETION
                  </span>

                  <Sparkles size={20} />

                  <strong>
                    {certificate.color === "red"
                      ? "CS50x"
                      : "Google"}
                  </strong>

                  <span className="certificate-art-course">
                    {certificate.color === "red"
                      ? "INTRODUCTION TO COMPUTER SCIENCE"
                      : "INTRODUCTION TO PYTHON"}
                  </span>

                  <span className="certificate-art-seal">
                    ✦
                  </span>

                  <small>{certificate.year}</small>

                </div>

              </div>


              {/* CERTIFICATE DETAILS */}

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


      {/* =====================================
          CONTACT
      ====================================== */}

      <section
        className="contact-section section"
        id="contact"
      >

        <div className="contact-copy">

          <span className="eyebrow">
            05 — CONTACT
          </span>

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
            <Code2 size={15} />
            GitHub
            <ArrowUpRight size={13} />
          </a>

        </div>


        {/* CONTACT FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="form-row">

            <label>
              NAME

              <input
                name="name"
                placeholder="Your name"
                required
              />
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


          <button
            type="submit"
            className="send-button"
          >
            Send message <Send size={14} />
          </button>


          <span className="form-note">
            Opens your email application to send the message.
          </span>

        </form>

      </section>


      {/* =====================================
          FOOTER
      ====================================== */}

      <footer className="footer">

        <a href="#home" className="footer-brand">
          Swetha <span>.</span>
        </a>

        <span>
          DESIGNED WITH INTENTION. BUILT BY SWETHA.
        </span>

        <a href="#home">
          BACK TO TOP ↑
        </a>

      </footer>


      {/* FLOATING BACK TO TOP */}

      <a
        href="#home"
        className="floating-moon"
        aria-label="Back to top"
      >
        ☾
      </a>

    </main>
  );
}

export default App;
