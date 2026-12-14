import Image from "next/image";
import { withBasePath } from "@/lib/paths";
import { publicAssetExists } from "@/lib/public-assets";
import type { Project } from "@/types/project";

export function ProjectMedia({ project }: { project: Project }) {
  const images = project.media.flatMap((slot) => {
    const path = `/projects/${project.slug}/${slot.file}`;
    return publicAssetExists(path) ? [{ slot, path }] : [];
  });

  if (images.length === 0) return null;

  return (
    <section className="content-section" aria-labelledby="media-title">
      <h2 className="section-heading" id="media-title">Project Media</h2>
      <div className="media-list">
        {images.map(({ slot, path }) => (
          <figure key={slot.file}>
            <div className="media-frame" style={{ aspectRatio: slot.aspect ?? "16 / 9" }}>
              <Image src={withBasePath(path)} alt={slot.alt} fill sizes="(max-width: 860px) 100vw, 760px" />
            </div>
            {slot.caption && <figcaption>{slot.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
