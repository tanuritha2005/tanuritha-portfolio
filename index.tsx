import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Code2,
  Database,
  Globe,
  Wrench,
  GraduationCap,
  Sparkles,
  Cpu,
  Brain,
  Home as HomeIcon,
  Send,
  ExternalLink,
  Layers,
  Server,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Porumamilla Tanuritha — Developer Portfolio" },
      {
        name: "description",
        content:
          "Aspiring Software Engineer, Front-End & Full-Stack Developer, and Data Analyst. M.Tech, VIT-AP University.",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundOrbs />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function BackgroundOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="animate-float absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div
        className="animate-float absolute top-1/3 right-0 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="animate-float absolute bottom-0 left-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
        style={{ animationDelay: "4s" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2 font-display font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">
            T
          </span>
          <span className="hidden sm:inline">Tanuritha</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="hover:text-foreground transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center px-6 pt-28 pb-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px] shadow-primary" />
            Available for opportunities
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Porumamilla
            <br />
            <span className="text-gradient">Tanuritha</span>
          </h1>
          <p className="mt-6 text-base text-muted-foreground sm:text-lg">
            Aspiring Software Engineer · Front-End & Full-Stack Developer · Data Analyst
          </p>
          <p className="mt-4 max-w-xl text-lg text-foreground/80 sm:text-xl">
            Building efficient, scalable, and user-friendly digital solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-glow-violet)] transition-shadow"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-6 py-3 text-sm font-semibold text-foreground hover:border-accent/60 hover:bg-card transition-colors"
            >
              Contact Me
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-muted-foreground">
            <a
              href="https://github.com/tanuritha2005"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/porumamilla-tanuritha-34a220289"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:tanuritha2005@gmail.com" className="hover:text-primary transition-colors" aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-64 sm:w-80 md:w-full md:max-w-sm animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-accent/30 to-transparent blur-2xl" />
          <div className="relative h-full w-full rounded-full border border-border bg-card p-1.5">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-br from-primary/20 via-card to-accent/20">
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-7xl font-bold text-gradient sm:text-8xl">PT</span>
              </div>
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/5" />
            </div>
          </div>
          <FloatingChip className="-top-2 -left-4" icon={<Code2 className="h-3.5 w-3.5" />} label="React" delay="0s" />
          <FloatingChip className="top-1/3 -right-6" icon={<Database className="h-3.5 w-3.5" />} label="SQL" delay="1.2s" />
          <FloatingChip className="-bottom-2 left-1/4" icon={<Cpu className="h-3.5 w-3.5" />} label="Python" delay="2.4s" />
        </div>
      </div>
    </section>
  );
}

function FloatingChip({
  icon,
  label,
  className,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={`animate-float absolute flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur ${className ?? ""}`}
      style={{ animationDelay: delay }}
    >
      <span className="text-primary">{icon}</span>
      {label}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-14 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-primary" />
        {eyebrow}
      </div>
      <h2 className="font-display text-4xl font-bold sm:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {description && <p className="mt-4 text-muted-foreground">{description}</p>}
    </div>
  );
}

function About() {
  const skillSnap = [
    { icon: <Code2 className="h-4 w-4" />, label: "Software" },
    { icon: <Globe className="h-4 w-4" />, label: "Web Dev" },
    { icon: <Database className="h-4 w-4" />, label: "Data" },
    { icon: <Brain className="h-4 w-4" />, label: "ML / AI" },
    { icon: <Sparkles className="h-4 w-4" />, label: "Writing" },
  ];
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="About" title="Curious mind, clean code." />
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm a <span className="text-foreground">final-year Integrated M.Tech student</span> at VIT-AP University
              (2022–2027), passionate about software development, web technologies, and turning data into clear,
              useful insights.
            </p>
            <p>
              My focus is on crafting interfaces and systems that are fast, accessible, and a pleasure to use — from
              responsive React front-ends to full-stack applications and data-driven tools.
            </p>
            <p>
              Outside of code, I love <span className="text-foreground">creative writing</span> — short stories and
              blogs that sharpen how I think and communicate.
            </p>
          </div>
          <div className="glow-card p-6">
            <div className="text-sm font-medium text-muted-foreground">Snapshot</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillSnap.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs"
                >
                  <span className="text-primary">{s.icon}</span>
                  {s.label}
                </span>
              ))}
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <Stat label="Years coding" value="4+" />
              <Stat label="Projects" value="3" />
              <Stat label="Languages" value="6+" />
              <Stat label="Focus" value="Full-Stack" />
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-3">
      <div className="font-display text-2xl font-bold text-gradient">{value}</div>
      <div className="mt-0.5 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Education" title="Academic journey." />
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-accent/30 to-transparent md:left-1/2" />
          <TimelineItem
            year="2022 — 2027"
            title="Integrated M.Tech"
            place="VIT-AP University"
            description="Five-year integrated program focused on software engineering, data systems, and applied computing. Currently in the final year."
          />
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  year,
  title,
  place,
  description,
}: {
  year: string;
  title: string;
  place: string;
  description: string;
}) {
  return (
    <div className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-10">
      <div className="md:text-right md:pr-10">
        <span className="text-sm font-medium text-primary">{year}</span>
      </div>
      <div className="relative md:pl-10">
        <span className="absolute -left-8 top-1.5 grid h-8 w-8 place-items-center rounded-full border border-primary/40 bg-card text-primary md:left-[-1.05rem]">
          <GraduationCap className="h-4 w-4" />
        </span>
        <div className="glow-card p-6">
          <h3 className="font-display text-xl font-semibold">{title}</h3>
          <div className="mt-1 text-sm text-muted-foreground">{place}</div>
          <p className="mt-3 text-sm text-foreground/80">{description}</p>
        </div>
      </div>
    </div>
  );
}

const SKILL_GROUPS = [
  {
    title: "Programming",
    icon: <Code2 className="h-5 w-5" />,
    skills: [
      { name: "Java", level: 85 },
      { name: "Python", level: 88 },
      { name: "C", level: 78 },
    ],
  },
  {
    title: "Web Development",
    icon: <Globe className="h-5 w-5" />,
    skills: [
      { name: "HTML / CSS", level: 92 },
      { name: "JavaScript", level: 86 },
      { name: "React", level: 82 },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: <Wrench className="h-5 w-5" />,
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 88 },
    ],
  },
  {
    title: "Data",
    icon: <Database className="h-5 w-5" />,
    skills: [
      { name: "SQL", level: 84 },
      { name: "Data Analysis", level: 80 },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Skills" title="Tools I build with." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((g) => (
            <div key={g.title} className="glow-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                  {g.icon}
                </span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-foreground/90">{s.name}</span>
                      <span className="text-muted-foreground">{s.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    title: "Code Insight",
    subtitle: "Intelligent Code Performance Analyzer",
    description:
      "Evaluates code performance and suggests optimizations, focusing on execution metrics, efficiency, and readability.",
    stack: ["Java", "Python", "Data Analysis"],
    icon: <Cpu className="h-5 w-5" />,
    featured: false,
  },
  {
    title: "Career Navigator for Students",
    subtitle: "AI-based Career Guidance System",
    description:
      "Resume upload, personalized career suggestions, skill-gap analysis, certification recommendations, and a tailored learning roadmap.",
    stack: ["Python", "Streamlit", "Machine Learning"],
    icon: <Brain className="h-5 w-5" />,
    featured: true,
  },
  {
    title: "IoT Smart Home Automation",
    subtitle: "Remote Control & Monitoring System",
    description:
      "Controls and monitors home devices remotely, improving energy efficiency and security through connected sensors.",
    stack: ["IoT", "Embedded Systems", "Networking"],
    icon: <HomeIcon className="h-5 w-5" />,
    featured: false,
  },
];

function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work."
          description="A few projects that reflect how I think — from performance tooling to AI-driven guidance and embedded systems."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className={`glow-card group relative flex flex-col p-6 ${p.featured ? "lg:row-span-1 lg:col-span-1 ring-1 ring-primary/20" : ""}`}
            >
              {p.featured && (
                <span className="absolute right-4 top-4 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  Featured
                </span>
              )}
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                {p.icon}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary/80">{p.subtitle}</p>
              <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] text-foreground/80"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href="https://github.com/tanuritha2005"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100"
              >
                View on GitHub <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Front-End Development",
    description:
      "Responsive, modern interfaces built with React, JavaScript, HTML and CSS — clean code, smooth UX, and pixel-precise design.",
    points: ["React component systems", "Responsive layouts", "Accessibility-first"],
  },
  {
    icon: <Server className="h-5 w-5" />,
    title: "Full-Stack Development",
    description:
      "End-to-end web applications — from data models and APIs to polished, production-ready front-ends.",
    points: ["REST APIs", "Database design", "Deploy & iterate"],
  },
];

function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Services" title="What I can build for you." />
        <div className="grid gap-5 md:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="glow-card p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/25 text-primary">
                {s.icon}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.description}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-foreground/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px] shadow-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something."
          description="Open to internships, full-time roles, and collaborations in software, web, and data."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            <ContactItem
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value="tanuritha2005@gmail.com"
              href="mailto:tanuritha2005@gmail.com"
            />
            <ContactItem icon={<Phone className="h-4 w-4" />} label="Phone" value="+91 6303064653" href="tel:+916303064653" />
            <ContactItem
              icon={<Linkedin className="h-4 w-4" />}
              label="LinkedIn"
              value="porumamilla-tanuritha"
              href="https://www.linkedin.com/in/porumamilla-tanuritha-34a220289"
            />
            <ContactItem
              icon={<Github className="h-4 w-4" />}
              label="GitHub"
              value="tanuritha2005"
              href="https://github.com/tanuritha2005"
            />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 4000);
            }}
            className="glow-card p-6 sm:p-8 space-y-4"
          >
            <Field label="Name" id="name">
              <input
                id="name"
                required
                maxLength={100}
                placeholder="Your full name"
                className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px] focus:shadow-primary/20"
              />
            </Field>
            <Field label="Email" id="email">
              <input
                id="email"
                type="email"
                required
                maxLength={255}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px] focus:shadow-primary/20"
              />
            </Field>
            <Field label="Message" id="message">
              <textarea
                id="message"
                required
                maxLength={1000}
                rows={5}
                placeholder="Tell me about your project or opportunity…"
                className="w-full resize-none rounded-lg border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-all focus:border-primary focus:shadow-[0_0_0_3px] focus:shadow-primary/20"
              />
            </Field>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:shadow-[var(--shadow-glow-violet)] transition-shadow"
            >
              <Send className="h-4 w-4" />
              {sent ? "Message sent" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="glow-card flex items-center gap-4 p-4 group"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary">{icon}</span>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-medium text-foreground">{value}</div>
      </div>
      <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
    </a>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/60 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <div>© {new Date().getFullYear()} Porumamilla Tanuritha. All rights reserved.</div>
        <div>Designed & built with care.</div>
      </div>
    </footer>
  );
}
