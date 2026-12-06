import { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  ArrowUpRight,
  Code2,
  Send,
  ExternalLink,
} from "lucide-react";
import "./App.css";

// ============================================
// PROJECTS
// ============================================

const projects = [
  {
    name: "Zenith Lite",
    category: "CS50X FINAL PROJECT · HARVARD UNIVERSITY",
    description:
      "A productivity dashboard developed as my CS50x Final Project, designed to help users organise tasks and manage their daily productivity through a simple, intuitive interface.",
    tags: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    color: "green",
    github: "https://github.com/Serenehue/zenith-lite",
    demo: "https://zenith-lite-2.onrender.com/",
  },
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
    name: "The Library",
    category: "PERSONAL PROJECT",
    description:
      "A digital reading shelf where readers can add books, record authors, rate their reads and keep personal thoughts in one place.",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "library",
    github: "https://github.com/Serenehue/The-Library",
    demo: "https://library-jet-phi.vercel.app/",
  },
  {
    name: "BloodLink",
    category: "S3 ACADEMIC PROJECT",
    description:
      "A blood donation management platform designed to simplify blood donation and management, particularly during emergencies.",
    tags: ["Java", "MySQL"],
    color: "bloodlink",
    github: "",
    demo: "https://bloodlink-portal.onrender.com",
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
    items: ["Python", "Flask", "Java", "SQLite", "MySQL"],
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
// CERTIFICATIONS AND MEMBERSHIPS
// ============================================

const certificates = [
  {
    name: "CS50x: Introduction to Computer Science",
    provider: "HARVARD UNIVERSITY · EDX",
    description:
      "An introduction to computer science covering algorithms, programming fundamentals, data structures and software development.",
    color: "red",
    year: "2026",
    image: "cs50x.png",
    file: "/certificates/cs50x.pdf",
  },
  {
    name: "Crash Course on Python",
    provider: "GOOGLE · COURSERA",
    description:
      "A foundation in Python programming, covering syntax, data types, control flow and practical programming concepts.",
    color: "blue",
    year: "2026",
    image: "google-python.png",
    file: "/certificates/google-python.pdf",
  },
  {
  name: "Google AI Professional Certificate",
  provider: "GOOGLE · COURSERA",
  description:
    "A professional certificate comprising eight courses covering AI fundamentals, brainstorming, research, communication, content creation, data analysis, app building and deployment.",
  color: "google-ai",
  year: "2026",
  image: "google-ai.png",
  file: "https://coursera.org/verify/professional-cert/5YIA7A18DJR1",
},
  {
    name: "The Joy of Computing using Python",
    provider: "NPTEL",
    description:
      "Completed with an Elite + Silver certificate and an overall score of 80/100.",
    color: "gold",
    year: "2026",
    distinction: "ELITE + SILVER · 80/100",
    image: "nptel-python.png",
    file: "/certificates/nptel-python.pdf",
  },
  {
    name: "Git and GitHub Essentials",
    provider: "IBM DEVELOPER SKILLS NETWORK · COURSERA",
    description:
      "A digital credential covering essential Git and GitHub concepts, including version control and working with repositories.",
    color: "ibm",
    year: "2026",
    image: "ibm-git-github-badge.png",
    file: "https://coursera.org/verify/W10DZETJA86K",
    credlyUrl:
      "https://www.credly.com/badges/283191b4-b66d-4472-9bd4-fdd2ef033d9d",
  },
  {
    name: "IEI Students’ Chapter Membership",
    provider: "THE INSTITUTION OF ENGINEERS (INDIA) · TKMCE",
    description:
      "Student membership of The Institution of Engineers (India), through the Students’ Chapter at Thangal Kunju Musaliar College of Engineering, Kollam. Valid through 2028.",
    color: "iei",
    year: "2028",
    image: "IEIESC_691005_TKMC_CS_44422.png",
    file: "/certificates/IEIESC_691005_TKMC_CS_44422.pdf",
    membershipNumber: "IEIESC/691005/TKMC/CS/44422",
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
// ZENITH LITE PREVIEW — CS50X FINAL PROJECT
// ============================================

function ZenithLitePreview() {
  return (
    <div
      className="zenith-lite-mockup"
      style={{
        minHeight: "175px",
        height: "100%",
        padding: "15px",
        boxSizing: "border-box",
        borderRadius: "5px",
        overflow: "hidden",
        background: "#f5f0e7",
        color: "#453d34",
        fontFamily: "inherit",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: "9px",
          borderBottom: "1px solid #ded5c8",
        }}
      >
        <strong style={{ fontSize: "17px", letterSpacing: "-0.7px" }}>
          zenith lite<span style={{ color: "#9b8061" }}>.</span>
        </strong>
        <span
          style={{
            fontSize: "7px",
            letterSpacing: "1.1px",
            color: "#8b7c6b",
          }}
        >
          YOUR DASHBOARD
        </span>
      </div>

      <div style={{ paddingTop: "13px" }}>
        <span
          style={{
            fontSize: "7px",
            letterSpacing: "1.2px",
            color: "#938575",
          }}
        >
          A LITTLE SPACE TO GET THINGS DONE
        </span>

        <h4
          style={{
            margin: "5px 0 3px",
            fontSize: "19px",
            fontWeight: 600,
            letterSpacing: "-0.5px",
          }}
        >
          Make today count.
        </h4>

        <p style={{ margin: 0, fontSize: "8px", color: "#897e72" }}>
          Organise your day, one task at a time.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
            marginTop: "12px",
          }}
        >
          <div
            style={{
              padding: "9px",
              background: "#e9e1d5",
              borderRadius: "4px",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "7px",
                color: "#887b6b",
              }}
            >
              MY TASKS
            </span>
            <strong
              style={{
                display: "block",
                margin: "4px 0",
                fontSize: "17px",
              }}
            >
              08
            </strong>
            <span style={{ fontSize: "7px", color: "#887b6b" }}>
              Stay on track
            </span>
          </div>

          <div
            style={{
              padding: "9px",
              background: "#e9e1d5",
              borderRadius: "4px",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "7px",
                color: "#887b6b",
              }}
            >
              COMPLETED
            </span>
            <strong
              style={{
                display: "block",
                margin: "4px 0",
                fontSize: "17px",
              }}
            >
              05
            </strong>
            <span style={{ fontSize: "7px", color: "#887b6b" }}>
              Keep going
            </span>
          </div>
        </div>

        <div style={{ marginTop: "11px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "5px",
              fontSize: "7px",
            }}
          >
            <strong>DAILY PROGRESS</strong>
            <span style={{ color: "#8b7c6b" }}>65%</span>
          </div>

          <div
            style={{
              height: "5px",
              borderRadius: "5px",
              background: "#e2d9cc",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "65%",
                height: "100%",
                borderRadius: "5px",
                background: "#9a8061",
              }}
            />
          </div>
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
// THE LIBRARY PREVIEW
// ============================================

function LibraryPreview() {
  return (
    <div className="library-mockup">
      <div className="library-topbar">
        <div>
          <span className="library-kicker">
            A LITTLE SPACE FOR STORIES
          </span>

          <h4>
            The Library<span>.</span>
          </h4>
        </div>

        <span className="library-mark">✦</span>
      </div>

      <div className="library-shelf">
        <div className="library-book library-book-one">
          <span>
            PRIDE &amp;<br />
            PREJUDICE
          </span>
        </div>

        <div className="library-book library-book-two">
          <span>
            THE<br />
            MIDNIGHT<br />
            LIBRARY
          </span>
        </div>

        <div className="library-book library-book-three">
          <span>
            ATOMIC<br />
            HABITS
          </span>
        </div>
      </div>

      <div className="library-caption">
        <span>YOUR PERSONAL BOOKSHELF</span>
        <strong>Read · Reflect · Repeat</strong>
      </div>
    </div>
  );
}

// ============================================
// BLOODLINK PREVIEW
// ============================================

function BloodLinkPreview() {
  return (
    <div className="bloodlink-mockup">
      <div className="bloodlink-top">
        <span className="bloodlink-logo">
          <span>♥</span> BloodLink
        </span>

        <span className="bloodlink-menu">☰</span>
      </div>

      <div className="bloodlink-content">
        <span className="bloodlink-kicker">
          EVERY DROP MATTERS
        </span>

        <h4>
          Donate blood.
          <br />
          <span>Save lives.</span>
        </h4>

        <p>
          Connecting donors with those in need.
        </p>

        <div className="bloodlink-button">
          Become a donor
        </div>
      </div>

      <div className="bloodlink-footer">
        <span>DONATE</span>
        <span>CONNECT</span>
        <span>SAVE LIVES</span>
      </div>
    </div>
  );
}

// ============================================
// PROJECT PREVIEW ROUTER
// ============================================

function ProjectPreview({ project }) {
  switch (project.name) {
    case "Zenith Lite":
      return <ZenithLitePreview />;

    case "Zenith":
      return <ZenithPreview />;

    case "BookNest":
      return <BookNestPreview />;

    case "The Library":
      return <LibraryPreview />;

    case "BloodLink":
      return <BloodLinkPreview />;

    default:
      return null;
  }
}

// ============================================
// MAIN APP
// ============================================

function App() {
  const [theme, setTheme] = useState("dark");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  // SCROLL PROGRESS
  useEffect(() => {
    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0;

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // ACTIVE NAVIGATION
  useEffect(() => {
    const sections = document.querySelectorAll(
      "#home, #about, #work, #skills, #certifications, #contact"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: "-15% 0px -45% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // SCROLL REVEAL
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".reveal-on-scroll"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // CONTACT FORM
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
      {/* SCROLL PROGRESS */}
      <div className="scroll-progress">
        <div
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* FLOATING CLOUDS */}
      <div className="cloud-layer" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span
            className={`floating-cloud cloud-${i + 1}`}
            key={i}
          />
        ))}
      </div>

      {/* STAR BACKGROUND */}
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

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand">
          Swetha Satheesh
        </a>

        <nav>
          <a
            href="#about"
            className={activeSection === "about" ? "active" : ""}
          >
            About
          </a>

          <a
            href="#work"
            className={activeSection === "work" ? "active" : ""}
          >
            Work
          </a>

          <a
            href="#skills"
            className={activeSection === "skills" ? "active" : ""}
          >
            Skills
          </a>

          <a
            href="#certifications"
            className={
              activeSection === "certifications" ? "active" : ""
            }
          >
            Certifications
          </a>

          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
          >
            Contact
          </a>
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
            {/* HERO */}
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
           A computer science student and UX enthusiast who
  believes software should feel as good as it works.
  I enjoy crafting thoughtful interfaces, exploring new
  technologies and building meaningful projects.
        </p>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
        </div>

        <div className="hero-moon">☾</div>
      </section>

      {/* ABOUT */}
      <section
        className="about-section section"
        id="about"
      >
        <div className="section-intro reveal-on-scroll">
          <span className="eyebrow">01 — ABOUT</span>

          <h2>
            Building with
            <br />
            <em>curiosity and care.</em>
          </h2>
        </div>

        <div className="about-details reveal-on-scroll">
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
            <span title="The Institution of Engineers (India)">
              ✧ &nbsp; IEI Member
            </span>
          </div>
        </div>

        <div className="stats-grid reveal-on-scroll">
          <div className="stat-card">
            <strong>05</strong>
            <span>PROJECTS BUILT</span>
          </div>

          <div className="stat-card">
            <strong>06</strong>
            <span>CREDENTIALS & MEMBERSHIPS</span>
          </div>

          <div className="stat-card">
            <strong>∞</strong>
            <span>THINGS TO LEARN</span>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        className="work-section section"
        id="work"
      >
        <div className="section-title-row reveal-on-scroll">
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
              className="project-row reveal-on-scroll"
              key={project.name}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`project-preview ${project.color}`}
              >
                <ProjectPreview project={project} />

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

                  {!project.github && (
                    <span>Source code not listed</span>
                  )}
                </div>
              </div>

              <a
                className="project-arrow"
                href={project.demo || project.github || "#work"}
                target={
                  project.demo || project.github
                    ? "_blank"
                    : undefined
                }
                rel="noreferrer"
                aria-label={`View ${project.name}`}
              >
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section
        className="skills-section section"
        id="skills"
      >
        <div className="reveal-on-scroll">
          <span className="eyebrow">03 — TOOLKIT</span>

          <h2>
            Skills & <em>tools.</em>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <div
              className="skill-column reveal-on-scroll"
              key={group.title}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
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

      {/* QUOTE */}
      <section className="quote-section reveal-on-scroll">
        <span className="quote-moon">☾</span>

        <p>
          "The sky is full of stars,
          <br />
          and the moon is full of dreams."
        </p>

        <span className="quote-moon right">☽</span>
      </section>
            {/* CERTIFICATIONS AND MEMBERSHIPS */}
      <section
        className="certifications-section section"
        id="certifications"
      >
        <div className="reveal-on-scroll">
          <span className="eyebrow">
            04 — CREDENTIALS & MEMBERSHIPS
          </span>

          <h2>
            <em>Credentials.</em>
          </h2>
        </div>

        <div className="certificate-list">
          {certificates.map((certificate, index) => (
            <article
              className="certificate-row reveal-on-scroll"
              key={certificate.name}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* CERTIFICATE IMAGE / PREVIEW */}
              <a
                className={`certificate-art certificate-pdf ${certificate.color}`}
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${certificate.name}`}
              >
                
{certificate.image ? (
  <img
    src={`/certificates/${certificate.image}`}
    alt={`${certificate.name} certificate`}
    className="certificate-thumbnail"
    loading="eager"
    onError={(event) => {
      event.currentTarget.style.display = "none";
    }}
  />
) : certificate.membershipNumber ? (
  <div className="iei-certificate-preview">
    <span className="iei-seal">IEI</span>
    <strong>STUDENTS' CHAPTER</strong>
    <span>Certificate of Membership</span>
    <small>VALID UP TO 2028</small>
  </div>
) : (
  <div
    style={{
      width: "100%",
      height: "100%",
      minHeight: "150px",
      padding: "18px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: "12px",
      textAlign: "center",
      background: "linear-gradient(145deg, #f7f1e8, #e8dfd2)",
      color: "#514638",
    }}
  >
    <span style={{ fontSize: "10px", letterSpacing: "2px" }}>
      {certificate.provider}
    </span>

    <strong style={{ fontSize: "19px" }}>
      {certificate.name}
    </strong>

    <small style={{ fontSize: "9px", letterSpacing: "1px" }}>
      PROFESSIONAL CREDENTIAL · {certificate.year}
    </small>
  </div>
)}

              </a>

              {/* CERTIFICATE INFORMATION */}
              <div className="certificate-info">
                <span className="certificate-provider">
                  {certificate.provider}
                </span>

                <h3>{certificate.name}</h3>

                <p>{certificate.description}</p>

                {certificate.distinction && (
                  <span className="certificate-distinction">
                    {certificate.distinction}
                  </span>
                )}

                <span className="certificate-year">
                  {certificate.membershipNumber
                    ? `Valid until ${certificate.year}`
                    : `Issued ${certificate.year}`}
                </span>

                {certificate.membershipNumber && (
                  <span className="certificate-year">
                    Membership No. {certificate.membershipNumber}
                  </span>
                )}

                <a
                  className="certificate-view-link"
                  href={certificate.file}
                  download={certificate.file.startsWith("/") ? true : undefined}
                  target={certificate.file.startsWith("/") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {certificate.file.startsWith("/")
                    ? certificate.membershipNumber
                      ? "Download Membership Certificate"
                      : "Download Certificate"
                    : "View Full Certificate"}
                  <ArrowUpRight size={14} />
                </a>

                {certificate.credlyUrl && (
                  <a
                    className="certificate-view-link"
                    href={certificate.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Credly Badge
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>

              <span className="certificate-number">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="contact-section section"
        id="contact"
      >
        <div className="contact-copy reveal-on-scroll">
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
            <Code2 size={15} />
            GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>

        <form
          className="contact-form reveal-on-scroll"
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

      {/* FOOTER */}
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