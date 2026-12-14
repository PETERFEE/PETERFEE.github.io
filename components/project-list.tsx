import Link from "next/link";
import type { Project } from "@/types/project";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="project-list" role="list">
      {projects.map((project) => (
        <li className="project-row" key={project.slug}>
          <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3>
          <p className="entry-meta">{project.category} <span aria-hidden>·</span> {project.year}</p>
          <p>{project.tagline}</p>
        </li>
      ))}
    </ul>
  );
}
