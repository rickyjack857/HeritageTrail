import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, MapPin } from "lucide-react";
import { toast } from "sonner";
import { SiteVisual } from "@/components/SiteVisual";
import { Button } from "@/components/ui/button";
import type { HeritageSite } from "@/data/heritage-sites";
import { toggleFavouriteSite } from "@/lib/heritage-store";

interface SiteCardProps {
  site: HeritageSite;
  isFavourite: boolean;
}

export function SiteCard({ site, isFavourite }: SiteCardProps) {
  const handleFavourite = () => {
    const added = toggleFavouriteSite(site.slug);
    toast(added ? `Saved ${site.name} to favourites` : `Removed ${site.name} from favourites`);
  };

  return (
    <article className="heritage-card flex flex-col overflow-hidden">
      <div className="relative aspect-16/10 overflow-hidden bg-muted">
        <SiteVisual site={site} className="h-full w-full transition-transform duration-500 hover:scale-105" />
        <Button variant="ghost" size="icon"
          type="button"
          onClick={handleFavourite}
          aria-label={isFavourite ? `Remove ${site.name} from favourites` : `Save ${site.name} to favourites`}
          className="absolute top-3 right-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm backdrop-blur-xs transition-colors hover:bg-card"
        >
          <Heart
            className={isFavourite ? "h-4 w-4 fill-primary text-primary" : "h-4 w-4 text-foreground"}
          />
        </Button>
        <span className="absolute bottom-3 left-3 rounded-sm bg-heritage-deep/85 px-2.5 py-1 text-xs font-medium tracking-wide text-heritage-deep-foreground backdrop-blur-xs">
          {site.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          {site.city}, {site.state}
        </p>
        <h3 className="mt-1.5 text-2xl font-semibold text-foreground">{site.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {site.shortDescription}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm font-medium">
          <Link
            to="/sites/$slug"
            params={{ slug: site.slug }}
            className="inline-flex items-center gap-1.5 text-primary transition-colors hover:text-primary/80"
          >
            Explore guide
            <ArrowRight className="h-4 w-4" />
          </Link>
          <span className="text-xs text-muted-foreground">{site.era.split(" · ")[0]}</span>
        </div>
      </div>
    </article>
  );
}