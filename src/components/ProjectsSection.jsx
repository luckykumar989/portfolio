import Container from "./Container";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work focused on responsive UI, APIs, and usability."
          description="A few projects that reflect how I approach frontend development: clean interfaces, reusable code, and features that feel fast and intuitive."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ProjectsSection;
