import { AnalyticsPlaceholder } from "@/components/AnalyticsPlaceholder";
import { Button } from "@/components/Button";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SectionWrapper } from "@/components/SectionWrapper";
import { contactEmail, hero, projects, skills, socialLinks } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_46%)] opacity-70" />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:px-8 lg:px-10">
          <section id="hero" className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
                Full Stack Developer
              </p>
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Hi, I’m {hero.name}. I build modern digital products.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                {hero.intro}
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="#projects" variant="primary">
                  View Projects
                </Button>
                <Button href="#contact" variant="secondary">
                  Contact
                </Button>
              </div>
            </div>

            <div className="rounded-[36px] border border-white/10 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Stack snapshot</p>
              <div className="mt-8 space-y-4">
                <div className="rounded-3xl bg-slate-950/80 p-6">
                  <p className="text-sm text-slate-400">Primary tools</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Next.js, .NET, AWS, Docker, PostgreSQL</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Experience", value: "5+ years" },
                    { label: "Delivery", value: "SaaS platforms" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-3xl bg-slate-950/80 p-5">
                      <p className="text-sm uppercase tracking-[0.35em] text-slate-500">{item.label}</p>
                      <p className="mt-3 text-xl font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <SectionWrapper
            id="about"
            title="About"
            description="A practical, polished approach to digital product engineering."
          >
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-6 text-slate-300">
                <p>
                  I help product teams bring sophisticated workflows to life with readable architecture, resilient APIs, and polished interfaces. My work focuses on reliable cloud infrastructure, fast front-end experiences, and seamless integrations.
                </p>
                <p>
                  I build with a balance between strong engineering fundamentals and high-quality design, ensuring projects ship on time and remain maintainable as the business scales.
                </p>
              </div>
              <div className="grid gap-4 rounded-[30px] border border-white/10 bg-slate-900/80 p-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Approach</p>
                  <p className="mt-3 text-slate-300">
                    Clean architecture, clear feedback loops, and fast iteration cycles.
                  </p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Deliverables</p>
                  <p className="mt-3 text-slate-300">
                    Web applications, APIs, integrations, and deployment pipelines for production-ready releases.
                  </p>
                </div>
              </div>
            </div>
          </SectionWrapper>

          <SectionWrapper id="projects" title="Projects" description="Selected work with tangible business impact.">
            <ProjectsSection projects={projects} />
          </SectionWrapper>

          <SectionWrapper id="skills" title="Skills" description="Focused expertise across full-stack delivery.">
            <div className="grid gap-6 md:grid-cols-3">
              {skills.map((group) => (
                <div key={group.category} className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8">
                  <h3 className="text-xl font-semibold text-white">{group.category}</h3>
                  <ul className="mt-6 space-y-3 text-slate-300">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SectionWrapper>

          <SectionWrapper id="contact" title="Contact" description="Let’s build something exceptional together.">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-6 text-slate-300">
                <p>
                  I’m available for new opportunities, freelance projects, and collaborative product work. Reach out by email or connect on your preferred network.
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex rounded-3xl bg-sky-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  {contactEmail}
                </a>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-400">Social</p>
                <div className="mt-6 flex flex-col gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-2xl border border-white/10 bg-slate-950/80 px-5 py-4 text-sm text-slate-200 transition hover:border-sky-400"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </SectionWrapper>

          <AnalyticsPlaceholder />
        </div>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/90 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Usema. Built with Next.js, TypeScript, and Tailwind CSS.</p>
          <p>Designed for scalable developer portfolios.</p>
        </div>
      </footer>
    </div>
  );
}
