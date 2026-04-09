"use client";

import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/data/portfolio";

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[32px] border border-white/10 bg-slate-900/70 p-8">
      <div className="h-6 w-32 rounded-full bg-slate-800" />
      <div className="mt-6 h-8 w-3/4 rounded-2xl bg-slate-800" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-full rounded-full bg-slate-800" />
        <div className="h-4 w-5/6 rounded-full bg-slate-800" />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="h-8 w-20 rounded-full bg-slate-800" />
        <span className="h-8 w-16 rounded-full bg-slate-800" />
        <span className="h-8 w-24 rounded-full bg-slate-800" />
      </div>
    </div>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {loading
        ? Array.from({ length: 3 }, (_, index) => <SkeletonCard key={index} />)
        : projects.map((project) => <ProjectCard key={project.title} project={project} />)}
    </div>
  );
}
