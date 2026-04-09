import { motion } from "framer-motion";
import type { Project } from "@/data/portfolio";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={cardVariants}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl"
    >
      <div className="flex items-center justify-between gap-4 text-sm text-slate-400">
        <span className="rounded-full bg-slate-800 px-3 py-1 uppercase tracking-[0.25em] text-slate-300">
          Project
        </span>
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 2).map((tech) => (
            <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-slate-100">{project.title}</h3>
      <p className="mt-4 text-base leading-7 text-slate-300">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.tech.map((tech) => (
          <span key={tech} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Live Site
        </a>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400 hover:text-white"
        >
          Repo
        </a>
      </div>
    </motion.article>
  );
}
