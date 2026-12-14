import Link from "next/link";
import { site } from "@/data/site";
import { withBasePath } from "@/lib/paths";

export function SiteNav() {
  return (
    <header className="site-header" id="top">
      <div className="page-width header-inner">
        <Link className="site-name" href="/">{site.name}</Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/#research">Research</Link>
          <Link href="/projects/">Projects</Link>
          <Link href="/#contact">Contact</Link>
          <a href={withBasePath(site.links.resume)}>Résumé</a>
        </nav>
      </div>
    </header>
  );
}
