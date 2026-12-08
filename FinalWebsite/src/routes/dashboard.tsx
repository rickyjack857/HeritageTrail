import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  CalendarCheck,
  Compass,
  Eye,
  Heart,
  LogOut,
  MessageSquare,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { SiteVisual } from "@/components/SiteVisual";
import { calculateVisitReadiness } from "@/lib/discovery";
import { Button } from "@/components/ui/button";
import { HERITAGE_SITES } from "@/data/heritage-sites";
import { setDemoUser, toggleFavouriteSite, useHeritageStore } from "@/lib/heritage-store";

export const Route = createFileRoute("/dashboard")({
  validateSearch: (search: Record<string, unknown>): { guest?: boolean } => search["guest"] === "true" || search["guest"] === true ? { guest: true } : {},
  head: () => ({
    meta: [
      { title: "Visitor Dashboard | HeritageTrail" },
      {
        name: "description",
        content: "View your saved heritage sites, recently explored monuments, and simulated visit plans.",
      },
      { property: "og:title", content: "Visitor Dashboard | HeritageTrail" },
      {
        property: "og:description",
        content: "Personal heritage discovery dashboard for saved places and visit planning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { hydrated, user, favourites, recentSites, bookings } = useHeritageStore();
  const navigate = useNavigate();
  const { guest } = Route.useSearch();
  useEffect(() => {
    if (!hydrated) return;
    if (guest) {
      setDemoUser({ name: "Guest", email: "guest@heritagetrail.demo", mode: "guest" });
      void navigate({ to: "/dashboard", search: {}, replace: true });
    } else if (!user) {
      void navigate({ to: "/auth", replace: true });
    }
  }, [hydrated, user, guest, navigate]);

  const favouriteSites = HERITAGE_SITES.filter((s) => favourites.includes(s.slug));
  const viewedSites = recentSites
    .map((slug) => HERITAGE_SITES.find((s) => s.slug === slug))
    .filter((s): s is (typeof HERITAGE_SITES)[number] => Boolean(s));

  const readiness = calculateVisitReadiness(favouriteSites.length, bookings.length);

  if (!hydrated || !user) return <div className="heritage-section text-center" role="status">Opening your dashboard…</div>;

  return (
    <div className="heritage-section">
      <div className="heritage-container space-y-10">
        <section className="heritage-band-dark rounded-xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="heritage-eyebrow-gold">Visitor Dashboard</p>
              <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
                Welcome, {user ? user.name : "Heritage Explorer"}
              </h1>
              <p className="mt-2 max-w-xl text-sm text-heritage-deep-foreground/85">
                Track favourite destinations, revisit recently viewed guides, and review your
                simulated heritage visit plans.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="hero">
                <Link to="/visit">Plan a Visit</Link>
              </Button>
              {user ? (
                <Button
                  type="button"
                  variant="heroOutline"
                  onClick={() => {
                    setDemoUser(null);
                    toast("Signed out");
                    void navigate({ to: "/auth" });
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              ) : (
                <Button asChild variant="heroOutline">
                  <Link to="/auth">Demo Sign In</Link>
                </Button>
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                <User className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-semibold text-foreground">Profile Summary</h2>
                <p className="text-xs text-muted-foreground">
                  {user ? (user.mode === "guest" ? "Guest session" : "Demo member") : "Not signed in"}
                </p>
              </div>
            </div>
            <dl className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-muted-foreground">Name</dt>
                <dd className="font-medium text-foreground">{user?.name ?? "Guest Visitor"}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-muted-foreground">Email</dt>
                <dd className="break-all font-medium text-foreground">{user?.email ?? "—"}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-muted-foreground">Mobile</dt>
                <dd className="font-medium text-foreground">{user?.mobile ?? "—"}</dd>
              </div>
              {user.location && <div className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">Location</dt><dd className="font-medium">{user.location}</dd></div>}
              {user.category && <div className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">Category</dt><dd className="font-medium">{user.category}</dd></div>}
            </dl>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Visit Readiness</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Save a destination and create a visit plan.
            </p>
            <div role="progressbar" aria-label="Visit readiness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={readiness} className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${readiness}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-primary">{readiness}% out of 100%</p>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
              <div>
                <p className="font-display text-2xl font-semibold text-foreground">{favouriteSites.length}</p>
                <p className="text-xs text-muted-foreground">Saved</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-foreground">{viewedSites.length}</p>
                <p className="text-xs text-muted-foreground">Viewed</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-foreground">{bookings.length}</p>
                <p className="text-xs text-muted-foreground">Plans</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-semibold text-foreground">Quick Navigation</h2>
            <div className="mt-4 grid gap-2.5 text-sm">
              <Link to="/explore" className="flex items-center gap-2.5 rounded-md bg-secondary/60 px-3.5 py-2.5 font-medium text-foreground hover:bg-secondary">
                <Compass className="h-4 w-4 text-primary" /> Explore Heritage Sites
              </Link>
              <Link to="/visit" className="flex items-center gap-2.5 rounded-md bg-secondary/60 px-3.5 py-2.5 font-medium text-foreground hover:bg-secondary">
                <CalendarCheck className="h-4 w-4 text-primary" /> Visit Planner & Billing
              </Link>
              <Link to="/responsible-tourism" className="flex items-center gap-2.5 rounded-md bg-secondary/60 px-3.5 py-2.5 font-medium text-foreground hover:bg-secondary">
                <ShieldCheck className="h-4 w-4 text-primary" /> Responsible Tourism Guide
              </Link>
              <Link to="/feedback" className="flex items-center gap-2.5 rounded-md bg-secondary/60 px-3.5 py-2.5 font-medium text-foreground hover:bg-secondary">
                <MessageSquare className="h-4 w-4 text-primary" /> Share Feedback
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
                <Heart className="h-5 w-5 text-primary" />
                Saved Favourites
              </h2>
              <Link to="/explore" className="text-sm font-medium text-primary hover:underline">
                Browse all
              </Link>
            </div>
            {favouriteSites.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                You haven't saved any heritage sites yet. Tap the heart icon on any site in Explore.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {favouriteSites.map((site) => (
                  <li key={site.slug} className="flex items-center justify-between gap-3 py-3">
                    <Link to="/sites/$slug" params={{ slug: site.slug }} className="flex items-center gap-3">
                      <SiteVisual site={site} className="h-12 w-16 shrink-0 rounded-sm" />
                      <div>
                        <p className="font-medium text-foreground hover:text-primary">{site.name}</p>
                        <p className="text-xs text-muted-foreground">{site.city}, {site.state}</p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        toggleFavouriteSite(site.slug);
                        toast(`Removed ${site.name}`);
                      }}
                      aria-label={`Remove ${site.name}`}
                      className="cursor-pointer p-2 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
              <Eye className="h-5 w-5 text-primary" />
              Recently Viewed Sites
            </h2>
            {viewedSites.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                Open any heritage site guide to see your recently explored destinations here.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {viewedSites.map((site) => (
                  <li key={site.slug} className="flex items-center justify-between py-3">
                    <div>
                      <Link
                        to="/sites/$slug"
                        params={{ slug: site.slug }}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {site.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {site.category} · {site.city}, {site.state}
                      </p>
                    </div>
                    <Link
                      to="/visit"
                      search={{ site: site.slug }}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Plan visit
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="rounded-lg border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-foreground">
              Visit Planning & Demo Bookings
            </h2>
            <Button asChild size="sm">
              <Link to="/visit">New Visit Plan</Link>
            </Button>
          </div>
          {bookings.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              No demo bookings yet. Use the Visit Planner to generate a demonstration booking reference.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="py-2.5 pr-4">Reference</th>
                    <th className="py-2.5 pr-4">Destination</th>
                    <th className="py-2.5 pr-4">Visit Date</th>
                    <th className="py-2.5 pr-4">Visitors</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bookings.map((b) => (
                    <tr key={b.refNumber}>
                      <td className="py-3 pr-4 font-mono text-xs font-semibold text-primary">
                        {b.refNumber}
                      </td>
                      <td className="py-3 pr-4 font-medium text-foreground">{b.siteName}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{b.visitDate}</td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {b.visitors} ({b.visitorCategory})
                      </td>
                      <td className="py-3">
                        <span className="rounded-full bg-heritage-gold-soft px-2.5 py-0.5 text-xs font-medium text-foreground">
                          Demo Confirmed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}