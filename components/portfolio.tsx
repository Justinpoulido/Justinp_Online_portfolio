"use client";

import {
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CloudCog,
  Code2,
  Database,
  Download,
  Layers3,
  Mail,
  Menu,
  Network,
  Send,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { experience } from "@/data/experience";
import { projects, type Project } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { ProjectModal } from "@/components/project-modal";
import { cn } from "@/lib/utils";

const OperationsHub = dynamic(
  () => import("@/components/operations-hub").then((module) => module.OperationsHub),
  {
    ssr: false,
    loading: () => (
      <div className="operations-hub hub-loading" aria-label="Loading digital operations hub">
        <div className="hub-loading-core" />
        <span>CONNECTING SYSTEMS...</span>
      </div>
    ),
  },
);

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Stack", "stack"],
  ["Contact", "contact"],
] as const;

const highlights = [
  { icon: Workflow, label: "Business Systems Automation" },
  { icon: Bot, label: "AI & Software Development" },
  { icon: CloudCog, label: "Cloud & Web Applications" },
  { icon: BriefcaseBusiness, label: "IT Infrastructure & Support" },
];

const stackGroups = [
  { label: "Build", icon: Code2, items: ["TypeScript", "React", "Next.js", "Python"] },
  { label: "Data", icon: Database, items: ["Supabase", "PostgreSQL", "SQLite", "Airtable"] },
  { label: "Automate", icon: Workflow, items: ["OpenAI", "Zapier", "Zoho", "Webhooks"] },
  { label: "Ship", icon: CloudCog, items: ["Vercel", "GitHub", "Cloud", "CI/CD"] },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      className={cn("section-heading", align === "center" && "section-heading-center")}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="section-kicker">
        <span />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </motion.div>
  );
}

function Magnetic({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  function handleMove(event: ReactMouseEvent<HTMLDivElement>) {
    if (!ref.current || reduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <div
      ref={ref}
      className={cn("magnetic", className)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </div>
  );
}

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setValue(end);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, inView, reduceMotion]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [skillFilter, setSkillFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formSent, setFormSent] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.05, 0.2, 0.5] },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function trackPointer(event: ReactMouseEvent<HTMLDivElement>) {
    if (!rootRef.current) return;
    rootRef.current.style.setProperty("--pointer-x", `${event.clientX}px`);
    rootRef.current.style.setProperty("--pointer-y", `${event.clientY}px`);
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSent(true);
    event.currentTarget.reset();
    window.setTimeout(() => setFormSent(false), 4500);
  }

  const visibleSkillGroups =
    skillFilter === "all"
      ? skillCategories
      : skillCategories.filter((category) => category.id === skillFilter);

  return (
    <div ref={rootRef} className="portfolio-root" onMouseMove={trackPointer}>
      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />
      <div className="cursor-glow" aria-hidden="true" />
      <header className="site-header">
        <nav className="page-shell nav-shell" aria-label="Main navigation">
          <a href="#home" className="brand" aria-label="Justin Poulido home">
            <span>JP</span>
            <strong>Justin Poulido</strong>
          </a>
          <div className="desktop-nav">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={cn(activeSection === id && "active")}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a className="resume-link" href="/Justin-Poulido-Resume.pdf" download>
              <Download size={15} />
              Resume
            </a>
            <button
              className="menu-button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-nav"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              {navigation.map(([label, id]) => (
                <a key={id} href={`#${id}`} onClick={() => setMobileMenuOpen(false)}>
                  {label} <ChevronRight size={16} />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid-overlay" />
          <div className="hero-aurora hero-aurora-blue" />
          <div className="hero-aurora hero-aurora-gold" />
          <div className="page-shell hero-layout">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="availability">
                <span />
                Available for opportunities
              </div>
              <h1>
                Justin
                <span>Poulido</span>
              </h1>
              <p className="hero-role">
                Computer Science Student <i /> Developer <i /> IT Solutions Builder
              </p>
              <p className="hero-description">
                I build web applications, automate business workflows, and solve real-world
                business challenges through software, AI, and intelligent automation.
              </p>
              <div className="hero-actions">
                <Magnetic>
                  <Button asChild size="lg">
                    <a href="#projects">
                      View Projects <ArrowRight size={17} />
                    </a>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button asChild variant="outline" size="lg">
                    <a href="#contact">
                      Contact Me <Mail size={16} />
                    </a>
                  </Button>
                </Magnetic>
              </div>
              <div className="hero-highlights">
                {highlights.map((item) => (
                  <div key={item.label}>
                    <item.icon size={17} />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <OperationsHub />
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about">
            <span>EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section id="about" className="section-shell about-section">
          <div className="page-shell">
            <div className="about-layout">
              <SectionHeading
                eyebrow="About Justin"
                title={
                  <>
                    Engineering software around
                    <span className="text-gradient"> real operations.</span>
                  </>
                }
              />
              <motion.div
                className="about-copy"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.65, delay: 0.12 }}
              >
                <p>
                  I&apos;m a Computer Science student and systems-minded developer who enjoys
                  working where software meets the day-to-day reality of a business.
                </p>
                <p>
                  My experience spans production support, workflow automation, cloud
                  applications, databases, and AI-assisted tools. I care about the full path from
                  a real operational problem to a solution people can trust and use.
                </p>
                <div className="about-principle">
                  <Sparkles size={18} />
                  <span>Practical systems. Clear outcomes. Thoughtful execution.</span>
                </div>
              </motion.div>
            </div>
            <div className="counter-grid">
              {[
                { value: 12, suffix: "+", label: "Projects built", icon: Layers3 },
                { value: 8, suffix: "+", label: "Systems automated", icon: Workflow },
                { value: 20, suffix: "+", label: "Technologies used", icon: Network },
                { value: 3, suffix: "+", label: "Years of experience", icon: Zap },
              ].map((item, index) => (
                <motion.div
                  className="counter-card"
                  key={item.label}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <item.icon size={20} />
                  <strong>
                    <Counter end={item.value} suffix={item.suffix} />
                  </strong>
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section-shell skills-section">
          <div className="page-shell">
            <SectionHeading
              eyebrow="Skills Ecosystem"
              title={
                <>
                  Technology chosen for
                  <span className="text-gradient"> the problem.</span>
                </>
              }
              copy="Filter the ecosystem to see where each tool fits and how confidently I use it."
            />
            <div className="skill-filters" role="group" aria-label="Filter skills">
              <button
                className={cn(skillFilter === "all" && "active")}
                onClick={() => setSkillFilter("all")}
              >
                All systems
              </button>
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  className={cn(skillFilter === category.id && "active")}
                  onClick={() => setSkillFilter(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
            <motion.div layout className="skill-groups">
              <AnimatePresence mode="popLayout">
                {visibleSkillGroups.map((category) => (
                  <motion.article
                    layout
                    key={category.id}
                    className="skill-group"
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.32 }}
                  >
                    <div className="skill-group-head">
                      <span>
                        <category.icon size={20} />
                      </span>
                      <div>
                        <h3>{category.label}</h3>
                        <p>{category.description}</p>
                      </div>
                    </div>
                    <div className="skill-list">
                      {category.skills.map((skill) => (
                        <div className="skill-row" key={skill.name}>
                          <div>
                            <strong>{skill.name}</strong>
                            <span>{skill.note}</span>
                          </div>
                          <div className="skill-meter" aria-label={`${skill.name} proficiency ${skill.level}%`}>
                            <motion.span
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, delay: 0.08 }}
                            />
                          </div>
                          <small>{skill.level}</small>
                        </div>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="section-shell projects-section">
          <div className="page-shell">
            <SectionHeading
              eyebrow="Selected Work"
              title={
                <>
                  Systems built to create
                  <span className="text-gradient"> measurable leverage.</span>
                </>
              }
              copy="Each project starts with an operational problem and ends with a clearer, faster, more dependable workflow."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <motion.button
                  className={cn("project-card", project.featured && "project-featured")}
                  key={project.slug}
                  onClick={() => setSelectedProject(project)}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
                  whileHover={{ y: -6 }}
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className={`project-preview accent-${project.accent}`}>
                    <div className="preview-topline">
                      <span>CASE STUDY / 0{index + 1}</span>
                      <ArrowUpRight size={17} />
                    </div>
                    <project.icon size={42} strokeWidth={1.3} />
                    <div className="preview-metrics">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="preview-scan" />
                  </div>
                  <div className="project-content">
                    <div>
                      <p>{project.shortTitle}</p>
                      <h3>{project.title}</h3>
                    </div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech">
                      {project.technologies.slice(0, 4).map((technology) => (
                        <Badge key={technology}>{technology}</Badge>
                      ))}
                    </div>
                    <span className="project-link">
                      Explore case study <ArrowRight size={15} />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-shell experience-section">
          <div className="page-shell experience-layout">
            <div className="experience-sticky">
              <SectionHeading
                eyebrow="Experience"
                title={
                  <>
                    Built in the space between
                    <span className="text-gradient"> support and engineering.</span>
                  </>
                }
                copy="My strongest work happens when technical systems need to make sense in a real operating environment."
              />
            </div>
            <div className="timeline">
              {experience.map((item, index) => (
                <motion.article
                  key={item.role}
                  className="timeline-item"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                >
                  <div className="timeline-marker">
                    <span>0{index + 1}</span>
                  </div>
                  <div>
                    <p>{item.area}</p>
                    <h3>{item.role}</h3>
                    <span>{item.period}</span>
                    <p className="timeline-description">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="section-shell stack-section">
          <div className="page-shell">
            <SectionHeading
              eyebrow="Technology Network"
              title={
                <>
                  One connected
                  <span className="text-gradient"> delivery system.</span>
                </>
              }
              copy="From interface to database to automation, each layer is selected to support the layers around it."
              align="center"
            />
            <div className="stack-flow">
              {stackGroups.map((group, index) => (
                <motion.div
                  className="stack-node"
                  key={group.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.09 }}
                >
                  <div className="stack-node-icon">
                    <group.icon size={21} />
                  </div>
                  <span>0{index + 1}</span>
                  <h3>{group.label}</h3>
                  <div>
                    {group.items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                  {index < stackGroups.length - 1 && (
                    <div className="stack-connector" aria-hidden="true">
                      <ChevronRight size={16} />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
            <div className="stack-status">
              <span>
                <i /> Systems online
              </span>
              <span>Design → Build → Automate → Operate</span>
              <span>Designed for maintainability</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell contact-section">
          <div className="contact-glow" />
          <div className="page-shell contact-layout">
            <div>
              <SectionHeading
                eyebrow="Start a Conversation"
                title={
                  <>
                    Have a system that should
                    <span className="text-gradient"> work better?</span>
                  </>
                }
                copy="Tell me what is slowing the operation down. I’m interested in software, automation, support, and thoughtful technical collaboration."
              />
              <div className="contact-links">
                <a href="mailto:jpoulido@gmail.com">
                  <Mail size={18} />
                  <span>
                    <small>Email</small>
                    jpoulido@gmail.com
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <div className="social-pending" aria-label="GitHub profile URL pending">
                  <GithubLogo size={18} />
                  <span>
                    <small>Code</small>
                    GitHub
                  </span>
                  <small>URL pending</small>
                </div>
                <div className="social-pending" aria-label="LinkedIn profile URL pending">
                  <LinkedinLogo size={18} />
                  <span>
                    <small>Network</small>
                    LinkedIn
                  </span>
                  <small>URL pending</small>
                </div>
              </div>
            </div>
            <motion.form
              className="contact-form"
              onSubmit={submitForm}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="form-heading">
                <div>
                  <span>PROJECT INTAKE</span>
                  <strong>Let&apos;s map the problem.</strong>
                </div>
                <i />
              </div>
              <div className="form-grid">
                <label>
                  Your name
                  <input name="name" placeholder="Jane Smith" required />
                </label>
                <label>
                  Email address
                  <input name="email" type="email" placeholder="jane@company.com" required />
                </label>
              </div>
              <label>
                What are you trying to improve?
                <select name="projectType" defaultValue="">
                  <option value="" disabled>
                    Select a project type
                  </option>
                  <option>Web application</option>
                  <option>Business automation</option>
                  <option>AI integration</option>
                  <option>IT systems support</option>
                </select>
              </label>
              <label>
                Project context
                <textarea
                  name="message"
                  rows={5}
                  placeholder="A few details about the workflow, system, or challenge..."
                  required
                />
              </label>
              <Button type="submit" size="lg" className="form-submit">
                Send project brief <Send size={16} />
              </Button>
              <AnimatePresence>
                {formSent && (
                  <motion.div
                    className="form-success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                >
                  <Check size={17} />
                    Brief captured in this demo. Email jpoulido@gmail.com to send it directly.
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell">
          <div className="brand">
            <span>JP</span>
            <strong>Justin Poulido</strong>
          </div>
          <p>Developer · Systems Builder · Automation Specialist</p>
          <div>
            <a href="mailto:jpoulido@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
            <span title="GitHub profile URL pending" aria-label="GitHub profile URL pending">
              <GithubLogo size={18} />
            </span>
            <span title="LinkedIn profile URL pending" aria-label="LinkedIn profile URL pending">
              <LinkedinLogo size={18} />
            </span>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={closeProject} />
    </div>
  );
}
