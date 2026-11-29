
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin,
  Code2, Database, BrainCircuit, Smartphone, Layers3,
  Sparkles, BriefcaseBusiness, GraduationCap, Send, Check, MessageCircle
} from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import { skills, projects, experience } from "./data.js";

// GitHub Pages-compatible paths for files in the public folder.
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL || "").trim();
const GITHUB_URL = (import.meta.env.VITE_GITHUB_URL || "").trim();
const LINKEDIN_URL = (import.meta.env.VITE_LINKEDIN_URL || "").trim();
const LINKEDIN_MESSAGE_URL = LINKEDIN_URL;

// International WhatsApp number: digits only.
const WHATSAPP_NUMBER = (
  import.meta.env.VITE_WHATSAPP_NUMBER || "94779495017"
).replace(/\D/g, "");

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Aakif, I found your portfolio and would like to connect."
);

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const root = document.documentElement;
      const scrollable = root.scrollHeight - window.innerHeight;

      setProgress(
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0
      );
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      className="scroll-progress"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}

const serviceCards = [
  {
    icon: Code2,
    title: "Backend Engineering",
    detail: "APIs, Python services and ERP workflows"
  },
  {
    icon: Database,
    title: "Data Science",
    detail: "Analytics, forecasting and useful insights"
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    detail: "Applied ML, NLP and speech technologies"
  },
  {
    icon: Smartphone,
    title: "Application Development",
    detail: "Responsive web and cross-platform mobile apps"
  }
];

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <div className="availability">
            <span className="pulse-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="eyebrow hero-hello">HELLO, I'M</p>

          <h1>
            Aakif Ahamed <span>H.</span>
          </h1>

          <div className="roles">
            Software Developer <i /> Data Scientist <i /> AI Enthusiast
          </div>

          <h2 className="hero-statement">
            Building intelligent products
            <br />
            <span>with data & code.</span>
          </h2>

          <p className="hero-description">
            I build practical software solutions by combining backend
            engineering, data science and machine learning to solve
            real-world problems.
          </p>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href="#projects"
            >
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              className="button button-ghost"
              href={asset("Aakif_cv.pdf")}
              target="_blank"
              rel="noreferrer"
              download
            >
              <Download size={17} /> Download CV
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <MapPin size={16} /> Sri Lanka
            </span>
            <b />
            <span>
              <span className="status-dot" />
              Open to opportunities
            </span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
      >
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="visual-glow" />

        <div className="character-frame">
          <motion.img
            src={asset("images/aakif-hoodie-cutout.png")}
            alt="Aakif standing in a black hoodie with headphones"
            fetchPriority="high"
            decoding="async"
            onError={(e) => {
              console.error("Hero image not found:", e.currentTarget.src);
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="float-card card-backend">
          <Code2 />
          <span>Backend<br />Development</span>
        </div>

        <div className="float-card card-data">
          <Database />
          <span>Data<br />Science</span>
        </div>

        <div className="float-card card-ai">
          <BrainCircuit />
          <span>Machine<br />Learning</span>
        </div>

        <div className="float-card card-erp">
          <Layers3 />
          <span>Odoo ERP<br />Development</span>
        </div>

        <div className="float-card card-mobile">
          <Smartphone />
          <span>Mobile App<br />Development</span>
        </div>
      </motion.div>

      <div className="hero-bottom">
        <div className="quick-stats">
          <div>
            <strong>03+</strong>
            <span>Featured projects</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Core disciplines</span>
          </div>
          <div>
            <strong>01</strong>
            <span>Internship experience</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Curiosity to learn</span>
          </div>
        </div>

        <a className="scroll-cue" href="#about">
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap section" id="about">
      <SectionTitle
        eyebrow="01 / ABOUT ME"
        title="Curious by nature. Builder by choice."
        text="I enjoy turning complex ideas into useful digital products."
      />

      <div className="about-grid">
        <div className="about-text">
          <p className="large-copy">
            I'm an IT undergraduate specializing in Data Science,
            with hands-on experience building backend systems,
            AI-powered features and full-stack applications.
          </p>

          <p>
            My interests sit at the intersection of software engineering
            and intelligent systems. I like understanding the problem
            first, choosing practical technology, and building something
            people can actually use.
          </p>

          <p>
            Currently, I'm developing FinSight AI and working on
            research into Sinhala and Tamil reading support using
            speech and language technologies.
          </p>

          <a className="text-link" href="#contact">
            Let's build something useful <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="service-grid">
          {serviceCards.map(({ icon: Icon, title, detail }, i) => (
            <motion.article
              className="service-card"
              key={title}
              whileHover={{ y: -5 }}
            >
              <span className="service-index">0{i + 1}</span>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-wrap section" id="skills">
      <SectionTitle
        eyebrow="02 / TOOLKIT"
        title="Tools I work with"
        text="A growing toolkit for building, analyzing and shipping software."
      />

      <div className="skills-showcase">
        <div className="skills-grid">
          {skills.map((group, i) => (
            <motion.div
              className="skill-panel"
              key={group.group}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -5 }}
            >
              <div className="skill-panel-head">
                <span>0{i + 1}</span>
                <h3>{group.group}</h3>
              </div>

              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-character"
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="character-glow" />

          <motion.img
            src={asset("images/aakif-working-macbook.png")}
            alt="Aakif working on a MacBook"
            className="working-character-image"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              console.error("Working image not found:", e.currentTarget.src);
            }}
            animate={{
              y: [0, -9, 0],
              rotate: [0, 0.4, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <div className="character-caption">
            <span className="status-dot" />
            <div>
              <strong>Building something meaningful.</strong>
              <p>Code · Create · Innovate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-wrap section" id="projects">
      <SectionTitle
        eyebrow="03 / SELECTED WORK"
        title="Projects with a purpose"
        text="A selection of software and research work I have been building."
      />

      <div className="projects-list">
        {projects.map((project) => (
          <motion.article
            className={`project-card ${project.accent}`}
            key={project.number}
            whileHover={{ y: -4 }}
          >
            <div className="project-number">{project.number}</div>

            <div className="project-main">
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-stack">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="project-side">
              <span className="project-status">
                <i />
                {project.status}
              </span>
              <span className="project-arrow">
                <ArrowUpRight size={22} />
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-wrap section" id="experience">
      <SectionTitle
        eyebrow="04 / JOURNEY"
        title="Experience & education"
      />

      <div className="experience-layout">
        <div className="timeline">
          {experience.map((item, i) => (
            <div className="timeline-item" key={item.role}>
              <div className="timeline-marker">
                {i === 0
                  ? <BriefcaseBusiness size={17} />
                  : <GraduationCap size={18} />}
              </div>

              <div className="timeline-content">
                <div className="timeline-top">
                  <span>{item.period}</span>
                  <span className="timeline-label">
                    {i === 0 ? "INDUSTRY" : "EDUCATION"}
                  </span>
                </div>

                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <motion.div
          className="experience-visual"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="experience-image-glow" />

          <motion.img
            src={asset("images/aakif-tech-showcase.png")}
            alt="Aakif surrounded by 3D programming technologies"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              console.error("Technology image not found:", e.currentTarget.src);
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <div className="experience-image-caption">
            <span>01 / DEVELOPER MODE</span>
            <strong>Turning ideas into technology.</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const email = CONTACT_EMAIL || "aakifahamed02012003@gmail.com";

  const whatsappHref =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  const linkedinProfile =
    LINKEDIN_URL ||
    "https://www.linkedin.com/in/aakif-a-9a5ab2265/";

  const github = GITHUB_URL || "https://github.com/Aakif-byte";

  return (
    <section className="section-wrap contact-section" id="contact">
      <div className="contact-orb" />

      <img
        className="contact-character"
        src={asset("images/aakif-sitting.png")}
        alt="Aakif seated on a neon platform"
        loading="lazy"
        decoding="async"
        onError={(e) => {
          console.error("Contact image not found:", e.currentTarget.src);
        }}
      />

      <div className="contact-content">
        <span className="eyebrow">05 / GET IN TOUCH</span>

        <h2>
          Have an idea?
          <br />
          <span>Let’s make it real.</span>
        </h2>

        <p>
          I’m open to opportunities, collaborations and
          conversations about software, data and AI.
        </p>

        <div className="contact-actions">
          <a
            className="button button-whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send Aakif a WhatsApp message"
          >
            <MessageCircle size={18} />
            Send WhatsApp message
            <ArrowUpRight size={17} />
          </a>

          <a
            className="button button-linkedin"
            href={linkedinProfile}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Aakif's LinkedIn profile and use the Message button"
          >
            <Linkedin size={18} />
            Message on LinkedIn
            <ArrowUpRight size={17} />
          </a>

          <a
            className="button button-primary"
            href={`mailto:${email}`}
            aria-label="Send Aakif an email"
          >
            <Mail size={18} />
            Send an email
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="social-row">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={18} /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />

      <Navbar />

      <ScrollProgress />

      <main id="main-content" tabIndex="-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">A.</span>
          <span>Aakif Ahamed</span>
        </a>

        <p>
          Designed & built with curiosity
          <Sparkles size={14} />
          © {new Date().getFullYear()} Aakif Ahamed
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}
