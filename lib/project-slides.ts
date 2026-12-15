import "server-only";
import { withBasePath } from "@/lib/paths";
import { publicAssetExists } from "@/lib/public-assets";
import type { Project, ProjectSlide } from "@/types/project";

export function getProjectSlides(project: Project): ProjectSlide[] {
  const slides: ProjectSlide[] = [];

  for (const slot of project.media) {
    const path = `/projects/${project.slug}/${slot.file}`;
    if (publicAssetExists(path)) {
      slides.push({ type: "image", src: withBasePath(path), alt: slot.alt, caption: slot.caption });
    }
  }

  for (const video of project.videos ?? []) {
    const start = video.startSeconds ?? 0;
    slides.push({
      type: "video",
      title: video.title,
      src: `https://www.youtube-nocookie.com/embed/${video.youtubeId}?start=${start}`,
      watchUrl: `https://www.youtube.com/watch?v=${video.youtubeId}&t=${start}s`,
    });
  }

  return slides;
}
