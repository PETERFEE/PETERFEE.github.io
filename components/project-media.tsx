import { ProjectCarousel } from "@/components/project-carousel";
import { getProjectSlides } from "@/lib/project-slides";
import type { Project } from "@/types/project";

export function ProjectMedia({ project }: { project: Project }) {
  const slides = getProjectSlides(project);
  if (!slides.length) return null;

  return (
    <section className="content-section" aria-labelledby="media-title">
      <h2 className="section-heading" id="media-title">Project Media</h2>
      <ProjectCarousel slides={slides} title={project.title} />
    </section>
  );
}
