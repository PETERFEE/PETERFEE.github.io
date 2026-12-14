import Link from "next/link";
import { DemoStage } from "@/components/demo-stage";
import { ProjectMedia } from "@/components/project-media";
import { withBasePath } from "@/lib/paths";
import type { Project } from "@/types/project";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <main className="page-width reading-page" id="main" tabIndex={-1}>
      <Link className="back-link" href="/projects/"><span aria-hidden>←</span> All projects</Link>
      <article>
        <header className="project-header">
          <p className="entry-meta">{project.category} <span aria-hidden>·</span> {project.year}</p>
          <h1>{project.title}</h1>
          <p className="project-tagline">{project.tagline}</p>
          {project.origin && <p className="entry-meta">{project.origin}</p>}
          <ul className="tags" aria-label="Technologies" role="list">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {(project.repo || project.demo) && (
            <div className="text-links">
              {project.repo && <a href={project.repo}>View repository</a>}
              {project.demo && <a href={withBasePath(project.demo)}>Live demo</a>}
            </div>
          )}
        </header>

        {project.demoEmbed && <DemoStage src={project.demoEmbed} title={project.title} />}

        {!project.stageOnly && (
          <>
            <section className="content-section" id={project.slug} aria-labelledby="overview-title">
              <h2 className="section-heading" id="overview-title">Overview</h2>
              <p>{project.summary}</p>
              {project.metrics && project.metrics.length > 0 && (
                <dl className="project-metrics">
                  {project.metrics.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>

            {project.features.length > 0 && (
              <section className="content-section" aria-labelledby="details-title">
                <h2 className="section-heading" id="details-title">Technical Details</h2>
                {project.features.map(({ title, detail }) => (
                  <div className="project-feature" key={title}>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                ))}
              </section>
            )}

            <ProjectMedia project={project} />
          </>
        )}
      </article>
    </main>
  );
}
