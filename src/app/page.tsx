
"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SiGithub } from "react-icons/si";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "shadcn/ui",
  "Node.js",
  "Express.js",
  "Python",
  "FastAPI",
  "REST APIs",
  "Socket.IO",
  "Zod",
  "PostgreSQL",
  "MySQL",
  "SQLite",
  "Drizzle ORM",
  "Better Auth",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "XGBoost",
  "Streamlit",
  "Plotly",
  "Matplotlib",
  "Ollama",
  "Qwen 2.5",
  "Sentence Transformers",
  "ChromaDB",
  "RAG",
  "OpenAI API",
  "Git",
  "GitHub",
  "Vite",
];

const projects = [
  {
    number: "01",
    name: "LocoNect",
    category: "FULL STACK WEB APPLICATION",
    description:
      "A full-stack local services marketplace connecting customers with service providers. Features authentication, role-based dashboards, service discovery, provider verification, bookings, reviews and notifications. Real-time chat implementation is in progress.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Socket.IO",
      "Zod",
    ],
    color: "bg-[#e8eee8]",
    label: "Currently Building",
    href: "https://github.com/alokthakur1472-creator/loconect",
    demoHref: "https://loconect.vercel.app/",
  },
  {
    number: "02",
    name: "MIKASA",
    category: "PERSONAL AI AGENT",
    description:
      "A locally powered personal AI agent featuring intelligent conversations, document processing, long-term memory, conversation history, web search, calculations and supported Windows PC operations.",
    technologies: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "Ollama",
      "Qwen 2.5",
      "SQLite",
    ],
    color: "bg-[#eee9e2]",
    label: "Successfully Tested",
    href: "https://github.com/alokthakur1472-creator/Mikasa",
    demoHref: undefined,
  },
  {
    number: "03",
    name: "DocuMind AI",
    category: "AI / RETRIEVAL-AUGMENTED GENERATION",
    description:
      "A document intelligence RAG assistant for asking grounded questions across research papers and company documents. Supports PDF, DOCX and TXT uploads, document extraction, semantic retrieval, Sentence Transformers embeddings, ChromaDB vector storage, OpenAI-generated answers and source citations with page references and excerpts.",
    technologies: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "Sentence Transformers",
      "ChromaDB",
      "OpenAI API",
      "PyMuPDF",
      "RAG",
    ],
    color: "bg-[#e8eee8]",
    label: "Live AI Project",
    href: "https://github.com/alokthakur1472-creator/DocuMind-AI",
    demoHref: "https://documind-web-epl2.onrender.com/",
  },
  {
    number: "04",
    name: "StockPilot",
    category: "FULL STACK INVENTORY MANAGEMENT",
    description:
      "A smart inventory management system for product tracking, stock monitoring, low-stock identification, inventory analytics, search, filtering and CSV exports.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MySQL",
      "REST APIs",
    ],
    color: "bg-[#eee9e2]",
    label: "Full Stack Project",
    href: "https://github.com/alokthakur1472-creator/StockPilot",
    demoHref: "https://stockpilot-frontend-ffrh.onrender.com/",
  },
  {
    number: "05",
    name: "SalesAI",
    category: "AI / MACHINE LEARNING",
    description:
      "An AI-powered sales forecasting and business intelligence dashboard featuring historical sales analysis, monthly trends, store comparisons and machine-learning-based forecasting.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "Streamlit",
      "Plotly",
    ],
    color: "bg-[#e8eee8]",
    label: "AI / ML Project",
    href: "https://github.com/alokthakur1472-creator/SalesAI",
    demoHref:
      "https://salesai-4pclppnmbenqwiakt9uexy.streamlit.app/",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-14 max-w-2xl"
    >
      <span className="eyebrow">{eyebrow}</span>

      <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-xl text-base leading-8 text-[#777873]">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main id="home" className="overflow-hidden">
      {/* NAVBAR */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#e9e7e1]/80 bg-[#faf9f6]/90 backdrop-blur-xl">
        <nav className="container-main flex h-[76px] items-center justify-between">
          <a
            href="#home"
            className="text-xl font-bold tracking-[-0.07em]"
          >
            alok<span className="text-[#647c72]">.</span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="nav-link text-[13px] font-medium text-[#686963] transition-colors hover:text-[#20211f]"
              >
                {item.name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-[#252823] px-5 py-3 text-xs font-medium text-white transition-all hover:bg-[#647c72] md:flex"
          >
            Let's talk <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-[#e9e7e1] p-2 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-[#e9e7e1] bg-[#faf9f6] md:hidden"
            >
              <div className="container-main flex flex-col py-5">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-[#e9e7e1] py-4 text-sm font-medium"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section className="grid-pattern relative flex min-h-[760px] items-center pt-28">
        <div className="container-main grid items-center gap-14 py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#e6e5de] bg-white/80 px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#83a28b] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#64846d]" />
              </span>

              <span className="text-xs font-medium text-[#686963]">
                Available for opportunities
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-5 text-sm font-medium tracking-wide text-[#777873]"
            >
              HELLO, I'M ALOK THAKUR
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="max-w-3xl text-[58px] font-semibold leading-[1.04] tracking-[-0.075em] sm:text-7xl lg:text-[82px]"
            >
              Building digital
              <br />
              experiences that
              <br />
              <span className="text-gradient">matter.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-8 max-w-lg text-base leading-8 text-[#777873] sm:text-lg"
            >
              I'm a Full Stack Developer passionate about creating
              modern, intuitive and scalable web applications.
              I turn ideas into meaningful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#252823] px-7 py-4 text-sm font-medium text-white transition-all hover:bg-[#647c72]"
              >
                Explore my work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#dcdad3] px-7 py-4 text-sm font-medium transition-all hover:border-[#647c72] hover:text-[#647c72]"
              >
                Get in touch
                <ArrowRight size={15} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 flex items-center gap-5"
            >
              <a
                href="https://github.com/alokthakur1472-creator"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-[#777873] transition-colors hover:text-[#20211f]"
              >
                <SiGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/alok-thakur-976142310/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-sm font-bold text-[#777873] transition-colors hover:text-[#20211f]"
              >
                in
              </a>

              <a
                href="mailto:alokthakur1472@gmail.com"
                aria-label="Email"
                className="text-[#777873] transition-colors hover:text-[#20211f]"
              >
                <Mail size={19} />
              </a>

              <span className="h-px w-12 bg-[#deddd6]" />

              <span className="text-xs text-[#85867f]">
                Based in India
              </span>
            </motion.div>
          </div>

          {/* PROFILE PHOTO */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="relative mx-auto w-full max-w-[390px]"
          >
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-[#dce5dc]" />
            <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-[#e5ebe4]" />

            <motion.div
              whileHover={{ rotate: 1.5, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="profile-image relative z-10 aspect-[4/5] overflow-hidden rounded-[190px_190px_24px_24px] border-[9px] border-white shadow-[0_30px_80px_#303c3020]"
              style={{
                backgroundImage: "url('/profile.png')",
              }}
              role="img"
              aria-label="Profile photo"
            />

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-8 -right-4 z-20 rounded-2xl border border-[#e9e7e1] bg-white p-4 shadow-xl sm:-right-10"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8eee8] text-[#647c72]">
                  <Code2 size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold">Full Stack</p>
                  <p className="mt-1 text-[10px] text-[#85867f]">
                    Developer
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#999a92] md:flex">
          <ArrowDown size={13} /> Scroll to explore
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="section-padding border-t border-[#e9e7e1] bg-white"
      >
        <div className="container-main grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="A little about me"
            title="Curiosity drives everything I build."
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="pt-2"
          >
            <p className="text-lg leading-9 text-[#62635e]">
              I'm a developer who enjoys turning complex problems
              into simple, useful and beautiful digital products.
              I believe great software is built with a balance of
              thoughtful design, clean code and attention to detail.
            </p>

            <p className="mt-6 text-base leading-8 text-[#85867f]">
              Currently, I'm focused on full stack development,
              building real-world applications and continuously
              improving my engineering skills. I enjoy learning
              new technologies and bringing ideas to life.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 border-b border-[#647c72] pb-2 text-sm font-semibold text-[#647c72] transition-all hover:gap-4"
            >
              More about me <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section-padding">
        <div className="container-main">
          <SectionHeading
            eyebrow="My toolkit"
            title="Technologies I work with."
            description="A growing collection of tools and technologies I use to build reliable, modern web applications."
          />

          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.055 },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill}
                variants={fadeUp}
                whileHover={{
                  y: -5,
                  backgroundColor: "#e8eee8",
                  borderColor: "#b8cbbd",
                }}
                className="rounded-full border border-[#e6e4dd] bg-white px-5 py-3 text-sm font-medium text-[#51534e] shadow-[0_3px_12px_#00000005] transition-colors"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="section-padding border-y border-[#e9e7e1] bg-white"
      >
        <div className="container-main">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects with purpose."
              description="A selection of things I've built while exploring ideas, solving problems and improving my development skills."
            />

            <a
              href="https://github.com/alokthakur1472-creator"
              target="_blank"
              rel="noreferrer"
              className="mb-14 inline-flex items-center gap-2 text-sm font-medium text-[#647c72] hover:gap-4"
            >
              GitHub profile <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="project-card overflow-hidden rounded-2xl border border-[#e9e7e1] bg-white"
              >
                <div
                  className={`relative flex h-[220px] items-center justify-center ${project.color}`}
                >
                  <span className="absolute left-6 top-6 text-xs font-semibold tracking-widest text-[#777873]">
                    {project.number}
                  </span>

                  <div className="text-center">
                    <Sparkles
                      className="mx-auto mb-3 text-[#647c72]"
                      size={30}
                    />
                    <p className="text-3xl font-semibold tracking-[-0.06em]">
                      {project.name}
                      {project.number === "01" && (
                        <span className="text-[#647c72]">.</span>
                      )}
                    </p>
                  </div>

                  <span className="absolute bottom-5 right-5 rounded-full bg-white/80 px-3 py-1.5 text-[10px] font-medium text-[#647c72]">
                    {project.label}
                  </span>
                </div>

                <div className="p-7">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#829387]">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                    {project.name}
                  </h3>

                  <p className="mt-4 min-h-[78px] text-sm leading-7 text-[#777873]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#f5f5f1] px-3 py-1.5 text-[10px] font-medium text-[#696a64]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* PROJECT LINKS */}
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    {project.demoHref && (
                      <a
                        href={project.demoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#252823] px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-[#647c72]"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                    )}

                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                    >
                      GitHub <SiGithub size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[28px] bg-[#252823] px-8 py-16 text-white sm:px-14 sm:py-20"
          >
            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-16 h-52 w-52 rounded-full border border-white/10" />

            <div className="relative z-10 max-w-2xl">
              <span className="eyebrow !text-[#a9c1ae]">
                Let's connect
              </span>

              <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.06em] sm:text-6xl">
                Have an idea?
                <br />
                Let's build it
                <span className="text-[#a9c1ae]"> together.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-white/55">
                I'm always open to discussing interesting projects,
                creative ideas and opportunities to collaborate.
              </p>

              {/* SAY HELLO - SINGLE ANCHOR, NO NESTED ANCHORS */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=alokthakur1472%40gmail.com&su=Hello%20Alok"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#252823] transition-all hover:bg-[#dce7df]"
              >
                Say hello <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e9e7e1] py-8">
        <div className="container-main flex flex-col items-center justify-between gap-5 sm:flex-row">
          <a
            href="#home"
            className="text-xl font-bold tracking-[-0.07em]"
          >
            alok<span className="text-[#647c72]">.</span>
          </a>

          <p className="text-xs text-[#85867f]">
            © 2026 Alok Thakur. Built with care.
          </p>

          <a
            href="#home"
            className="text-xs font-medium text-[#647c72] hover:underline"
          >
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}
