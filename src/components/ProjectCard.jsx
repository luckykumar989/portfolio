function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-slate-400">{project.year}</p>
          <h3 className="mt-3 text-2xl font-semibold text-stone-950 dark:text-slate-50">{project.title}</h3>
        </div>
        <span className="rounded-full bg-sky-50 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
          Project
        </span>
      </div>

      <p className="mt-5 text-sm leading-7 text-stone-600 dark:text-slate-300">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-stone-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-xl bg-stone-900 px-4 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-stone-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-300"
          >
            Live Project
          </a>
        ) : (
          <span className="inline-flex items-center rounded-xl border border-dashed border-stone-300 px-4 py-3 text-sm text-stone-500 dark:border-slate-700 dark:text-slate-400">
            Live link coming soon
          </span>
        )}

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-stone-900 transition-colors duration-200 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          {project.repoLabel}
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
