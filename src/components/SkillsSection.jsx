import Container from "./Container";
import SectionHeading from "./SectionHeading";

function SkillsSection({ skills }) {
  const cardClasses = [
    "border-sky-100 bg-sky-50/70 dark:border-sky-900 dark:bg-sky-950/35",
    "border-emerald-100 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/35",
    "border-amber-100 bg-amber-50/80 dark:border-amber-900 dark:bg-amber-950/35",
    "border-rose-100 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/35",
  ];

  return (
    <section id="skills" className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Skills"
          title="A practical stack built around modern frontend development."
          description="I like keeping tools focused and dependable. These are the technologies and strengths I rely on most often while building and refining products."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((group, index) => (
            <article
              key={group.title}
              className={`rounded-3xl border p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 dark:shadow-black/20 ${cardClasses[index % cardClasses.length]}`}
            >
              <h3 className="text-lg font-semibold text-stone-950 dark:text-slate-50">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/80 bg-white/80 px-3 py-2 text-sm text-stone-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default SkillsSection;
