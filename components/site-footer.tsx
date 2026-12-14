import { contactLinks, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="page-width site-footer" id="contact">
      <h2>Contact</h2>
      <p><a href={site.links.email}>{site.links.email.slice("mailto:".length)}</a></p>
      <div className="text-links">
        {contactLinks.slice(1).map(({ label, href }) => (
          <a href={href} key={label}>{label}</a>
        ))}
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
