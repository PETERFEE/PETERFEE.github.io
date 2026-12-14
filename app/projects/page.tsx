import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main className="page-width reading-page" id="main" tabIndex={-1}>
      <h1 className="section-heading">Projects</h1>
      <ProjectList projects={projects} />
      <section className="content-section" aria-labelledby="coursework-title">
        <h2 className="section-heading" id="coursework-title">Coursework</h2>
        <div className="project-row">
          <h3><a href="https://github.com/PETERFEE/sv-tutorial_Stits">SystemVerilog Tutorial</a></h3>
          <p>Exercises from Greg Stitt’s University of Florida SystemVerilog course.</p>
        </div>
      </section>
    </main>
  );
}
