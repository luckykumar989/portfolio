import Container from "./Container";
import SectionHeading from "./SectionHeading";

function AboutSection({ about, education }) {
  const summaryCards = [
    {
      title: "Education",
      value: education.degree,
      detail: `${education.school} - ${education.period}`,
      className: "border-sky-100 bg-sky-50/70 dark:border-sky-900 dark:bg-sky-950/35",
    },
    {
      title: "Current Focus",
      value: "Frontend + Full-Stack Growth",
      detail: "React.js today, Node.js and Express.js in active learning.",
      className: "border-emerald-100 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/35",
    },
    {
      title: "Interests",
      value: "Scalable products",
      detail: "Open source, maintainable UI systems, and practical UX improvements.",
      className: "border-amber-100 bg-amber-50/80 dark:border-amber-900 dark:bg-amber-950/35",
    },
  ];

  const highlightClasses = [
    "border-sky-100 bg-sky-50/70 dark:border-sky-900 dark:bg-sky-950/35",
    "border-emerald-100 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/35",
    "border-amber-100 bg-amber-50/80 dark:border-amber-900 dark:bg-amber-950/35",
  ];

  return (
    <section id="about" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="About"
          title="A developer who cares about clean execution and real usability."
          description={about.paragraph}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
            <h3 className="text-lg font-semibold text-stone-950 dark:text-slate-50">What I bring</h3>
            <div className="mt-5 grid gap-3">
              {about.highlights.map((highlight, index) => (
                <div
                  key={highlight}
                  className={`rounded-2xl border px-4 py-4 text-sm leading-6 text-stone-700 dark:text-slate-200 ${highlightClasses[index % highlightClasses.length]}`}
                >
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {summaryCards.map((card) => (
              <div key={card.title} className={`rounded-3xl border p-6 shadow-sm dark:shadow-black/20 ${card.className}`}>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-slate-400">
                  {card.title}
                </p>
                <p className="mt-3 text-xl font-semibold text-stone-950 dark:text-slate-50">{card.value}</p>
                <p className="mt-3 text-sm leading-6 text-stone-600 dark:text-slate-300">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default AboutSection;
