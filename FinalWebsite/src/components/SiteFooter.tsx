import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="heritage-band-dark border-t border-heritage-deep-foreground/10">
      <div className="heritage-container py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-heritage-gold font-display text-xl font-bold text-accent-foreground">
                H
              </span>
              <span className="font-display text-2xl font-semibold text-heritage-deep-foreground">
                HeritageTrail
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-heritage-deep-foreground/75">
              Local Heritage Discovery and Responsible Tourism Portal. Learn before you travel,
              respect living traditions, and preserve India's monuments for generations ahead.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-heritage-gold">
              Explore Portal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-heritage-deep-foreground/80">
              <li><Link to="/explore" className="hover:text-heritage-gold">Explore Heritage Sites</Link></li>
              <li><Link to="/visit" className="hover:text-heritage-gold">Visit Planner & Billing</Link></li>
              <li><Link to="/gallery" className="hover:text-heritage-gold">Heritage Gallery</Link></li>
              <li><Link to="/responsible-tourism" className="hover:text-heritage-gold">Responsible Tourism</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-heritage-gold">
              Visitor & Project
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-heritage-deep-foreground/80">
              <li><Link to="/dashboard" className="hover:text-heritage-gold">Visitor Dashboard</Link></li>
              <li><Link to="/feedback" className="hover:text-heritage-gold">Tourist Feedback</Link></li>
              <li><Link to="/about" className="hover:text-heritage-gold">About Team 10</Link></li>
              <li><Link to="/contact" className="hover:text-heritage-gold">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-heritage-deep-foreground/15 pt-6 text-xs text-heritage-deep-foreground/65">
          <p>© 2026 Team HeritageTrail · Team 10 · Sri Krishna College of Engineering and Technology, Department of Computer Science.</p>
          <p>Demonstration academic portal — sample timings, fees, and local browser state.</p>
        </div>
      </div>
    </footer>
  );
}