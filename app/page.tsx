import Image from "next/image";
import Link from "next/link";
import { ProjectCarousel } from "@/components/project-carousel";
import { ProjectList } from "@/components/project-list";
import { bio } from "@/data/bio";
import { projects } from "@/data/projects";
import { contactLinks, site, skills } from "@/data/site";
import { withBasePath } from "@/lib/paths";
import { getProjectSlides } from "@/lib/project-slides";
import { publicAssetExists } from "@/lib/public-assets";

const selectedProjects = projects.filter((project) => project.featured);
const gallery = projects
  .map((project) => ({ project, slides: getProjectSlides(project) }))
  .filter(({ slides }) => slides.length > 0);

export default function Page() {
  return (
    <main className="page-width home-layout" id="main" tabIndex={-1}>
      <header className="profile">
        {publicAssetExists(bio.avatar) ? (
          <Image
            className="profile-photo"
            src={withBasePath(bio.avatar)}
            alt={`Portrait of ${site.name}`}
            width={480}
            height={480}
            priority
          />
        ) : (
          <div className="profile-photo profile-monogram" aria-hidden>{bio.initials}</div>
        )}
        <div>
          <h1>{site.name}</h1>
          <p className="profile-role">{bio.role}</p>
          <p className="profile-university">{bio.university}</p>
          <p className="profile-location">{bio.location}</p>
          <div className="text-links profile-links">
            {contactLinks.map(({ label, href }) => (
              <a href={href} key={label}>{label}</a>
            ))}
          </div>
        </div>
      </header>

      <div className="home-content">
        {gallery.length > 0 && (
          <section className="content-section" id="gallery" aria-labelledby="gallery-title">
            <h2 className="section-heading" id="gallery-title">Project Gallery</h2>
            {gallery.map(({ project, slides }, index) => (
              <article className="gallery-project" key={project.slug}>
                <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3>
                <p>{project.tagline}.</p>
                <ProjectCarousel slides={slides} title={project.title} priority={index === 0} />
              </article>
            ))}
          </section>
        )}

        <section className="content-section" id="about" aria-labelledby="about-title">
          <h2 className="section-heading" id="about-title">About Me</h2>
          {bio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="content-section" id="research" aria-labelledby="research-title">
          <h2 className="section-heading" id="research-title">Research Experience</h2>
          {bio.experience.map((experience) => (
            <article className="experience" key={experience.lab}>
              <h3>{experience.lab}</h3>
              <p className="entry-meta">
                <span>{experience.role}</span>
                <span>{experience.period}</span>
              </p>
              <ul className="bullet-list">
                {experience.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className="content-section" id="education" aria-labelledby="education-title">
          <h2 className="section-heading" id="education-title">Education</h2>
          <h3>{bio.education.degree}</h3>
          <p className="entry-meta">
            <span>{bio.university}</span>
            <span>{bio.education.period}</span>
          </p>
          <p>{bio.education.coursework}</p>
        </section>

        <section className="content-section" aria-labelledby="work">
          <h2 className="section-heading" id="work">Selected Projects</h2>
          <ProjectList projects={selectedProjects} />
          <Link className="all-projects" id="more" href="/projects/">View all projects <span aria-hidden>→</span></Link>
        </section>
      </div>

      <section className="skills" id="toolchain" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        {skills.map(({ group, items }) => (
          <div className="skill-group" key={group}>
            <h3>{group}</h3>
            <ul className="tags" role="list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
