import ButtonLink from "./ButtonLink";
import Container from "./Container";
import profilePlaceholder from "../assests/profile-placeholder.svg";

function HeroSection({ portfolio }) {
  return (
    <section id="home" className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="animate-fade-up">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-stone-500 dark:text-slate-400">
              {portfolio.role}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-stone-950 dark:text-slate-50 sm:text-5xl lg:text-6xl">
              {portfolio.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600 dark:text-slate-300">
              {portfolio.tagline}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-stone-600 dark:text-slate-300">
              {portfolio.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#projects">View Projects</ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Contact Me
              </ButtonLink>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-sm text-stone-600 dark:text-slate-300">
              <span className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 shadow-sm dark:border-sky-900 dark:bg-sky-950/60">
                {portfolio.location}
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/60">
                Open to frontend opportunities
              </span>
            </div>
          </div>

          <div className="animate-fade-up">
            <div className="mx-auto flex max-w-sm flex-col items-center rounded-[2rem] border border-slate-200 bg-white p-6 text-center shadow-md dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
              <img
                src={profilePlaceholder}
                alt="Minimal profile placeholder"
                className="h-72 w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 object-cover dark:border-slate-700 dark:bg-slate-800"
              />
              <div className="mt-6 w-full rounded-2xl border border-sky-100 bg-sky-50 p-4 text-left dark:border-sky-900 dark:bg-sky-950/50">
                <p className="text-sm font-medium text-sky-700 dark:text-sky-300">Focus</p>
                <p className="mt-2 text-lg font-semibold text-stone-950 dark:text-slate-50">React-driven interfaces</p>
                <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-slate-300">
                  Thoughtful frontend work with responsive layouts, reusable components, and API-powered features.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
