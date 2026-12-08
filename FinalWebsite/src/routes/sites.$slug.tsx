import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarCheck,
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { SiteVisual } from "@/components/SiteVisual";
import { Button } from "@/components/ui/button";
import { HERITAGE_SITES } from "@/data/heritage-sites";
import { recordRecentSite, toggleFavouriteSite, useHeritageStore } from "@/lib/heritage-store";

export const Route = createFileRoute("/sites/$slug")({
  loader: ({ params }) => {
    const site = HERITAGE_SITES.find((item) => item.slug === params.slug);
    if (!site) throw notFound();
    return { site };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Site Not Found | HeritageTrail" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${loaderData.site.name} | HeritageTrail` },
        { name: "description", content: loaderData.site.shortDescription },
        { property: "og:title", content: `${loaderData.site.name} | HeritageTrail` },
        { property: "og:description", content: loaderData.site.shortDescription },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SiteDetailPage,
});

function SiteDetailPage() {
  const { site } = Route.useLoaderData();
  const { favourites } = useHeritageStore();
  const isFavourite = favourites.includes(site.slug);

  useEffect(() => {
    recordRecentSite(site.slug);
  }, [site.slug]);

  const handleFavourite = () => {
    const added = toggleFavouriteSite(site.slug);
    toast(added ? `Saved ${site.name} to favourites` : `Removed ${site.name} from favourites`);
  };

  return (
    <div>
      <section className="relative min-h-[24rem] overflow-hidden bg-heritage-deep sm:min-h-[30rem]">
        <SiteVisual site={site} eager className="absolute inset-0 h-full w-full" />
        <div className="heritage-hero-scrim absolute inset-0" />
        <div className="heritage-container relative flex min-h-[24rem] flex-col justify-between py-8 text-heritage-deep-foreground sm:min-h-[30rem] sm:py-12">
          <Link
            to="/explore"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-heritage-deep-foreground/90 hover:text-heritage-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Explore
          </Link>

          <div className="max-w-3xl">
            <p className="heritage-eyebrow-gold">{site.category} · {site.era}</p>
            <h1 className="mt-2 text-4xl font-semibold sm:text-6xl">{site.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-base text-heritage-deep-foreground/90">
              <MapPin className="h-4 w-4 text-heritage-gold" />
              {site.city}, {site.state}, India
            </p>
          </div>
        </div>
      </section>

      <section className="heritage-section">
        <div className="heritage-container grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold text-foreground">Historical Background</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{site.history}</p>
            </div>

            <div>
              <h2 className="text-3xl font-semibold text-foreground">What You Will Experience</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {site.description}
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/70 p-6">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Responsible Tourism Guidelines
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground">
                {site.guidelines.map((rule) => (
                  <li key={rule} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-heritage-gold" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-xs">
              <h2 className="text-2xl font-semibold text-foreground">Visitor Information</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Timings and tariffs shown below are sample demonstration data for project study.
              </p>

              <dl className="mt-5 space-y-4 border-t border-border pt-5 text-sm">
                <div className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <dt className="font-medium text-foreground">Visiting Hours</dt>
                    <dd className="text-muted-foreground">{site.visitingHours}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <dt className="font-medium text-foreground">Entry Fee</dt>
                    <dd className="text-muted-foreground">{site.entryFee}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <dt className="font-medium text-foreground">Directions</dt>
                    <dd>
                      <a
                        href={site.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg" className="w-full">
                  <Link to="/visit" search={{ site: site.slug }}>
                    <CalendarCheck className="h-4 w-4" />
                    Plan Your Visit
                  </Link>
                </Button>
                <Button type="button" variant="outline" onClick={handleFavourite} className="w-full">
                  <Heart className={isFavourite ? "h-4 w-4 fill-primary text-primary" : "h-4 w-4"} />
                  {isFavourite ? "Saved in Favourites" : "Save to Favourites"}
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}