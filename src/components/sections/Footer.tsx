import { getProfile } from "@/lib/content";

export default async function Footer({ homeHref = "#top" }: { homeHref?: string }) {
  const profile = await getProfile();

  return (
    <footer className="ea-footer">
      <div className="ea-section-wrap ea-footer-inner">
        <a href={homeHref} className="ea-footer-mark" aria-label={`${profile.wordmark}, ${homeHref === "#top" ? "back to top" : "home"}`}>
          {profile.wordmark}
        </a>
        <p className="ea-footer-copy">
          {`© ${new Date().getFullYear()} ${profile.name.first} ${profile.name.last} · ${profile.location}`}
        </p>
        <ul className="ea-footer-links">
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="ea-link">
              LinkedIn
            </a>
          </li>
          <li aria-hidden className="text-ea-accent">
            /
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer" className="ea-link">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
