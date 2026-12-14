import { withBasePath } from "@/lib/paths";

interface DemoStageProps {
  src: string;
  title: string;
}

export function DemoStage({ src, title }: DemoStageProps) {
  const resolved = withBasePath(src);

  return (
    <section className="content-section" aria-labelledby="demo-title">
      <h2 className="section-heading" id="demo-title">Live Demo</h2>
      <iframe
        className="demo-frame"
        src={resolved}
        title={title}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        allow="accelerometer; gyroscope"
      />
      <p><a href={resolved} target="_blank" rel="noreferrer">Open demo in a new tab</a></p>
    </section>
  );
}
