import { Link } from "@tanstack/react-router";
import { Menu, User, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useHeritageStore } from "@/lib/heritage-store";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/visit", label: "Plan Visit" },
  { to: "/gallery", label: "Gallery" },
  { to: "/responsible-tourism", label: "Responsible Travel" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/feedback", label: "Feedback" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user } = useHeritageStore();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="heritage-container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-primary font-display text-xl font-bold text-primary-foreground">
            H
          </span>
          <span className="leading-tight">
            <strong className="block font-display text-xl font-semibold tracking-tight text-foreground">
              HeritageTrail
            </strong>
            <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Discover · Respect · Preserve
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="heritage-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 xl:flex">
          <Button asChild variant="outline" size="sm">
            <Link to="/auth">
              <User className="h-3.5 w-3.5" />
              {user ? user.name.split(" ")[0] : "Sign In"}
            </Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border text-foreground xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-card xl:hidden">
          <nav aria-label="Mobile navigation" className="heritage-container flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border pt-3">
              <Button asChild className="w-full" onClick={() => setOpen(false)}>
                <Link to="/auth">
                  <User className="h-4 w-4" />
                  {user ? `Account (${user.name})` : "Sign In / Register"}
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}