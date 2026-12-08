import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Ban,
  BookOpenCheck,
  HandHeart,
  Landmark,
  Leaf,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESPONSIBLE_PRINCIPLES } from "@/data/heritage-sites";

const ICONS = [Leaf, HandHeart, Landmark, BookOpenCheck, ShieldAlert, Ban] as const;

export const Route = createFileRoute("/responsible-tourism")({
  head: () => ({
    meta: [
      { title: "Responsible Tourism | HeritageTrail" },
      {
        name: "description",
        content: "Learn how to protect monuments, respect local culture, avoid littering, and support heritage communities across India.",
      },
      { property: "og:title", content: "Responsible Tourism | HeritageTrail" },
      {
        property: "og:description",
        content: "Six practical principles for respectful, preservation-minded heritage travel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResponsibleTourismPage,
});

function ResponsibleTourismPage() {
  return (
    <div>
      <section className="heritage-band-dark py-16 sm:py-24">
        <div className="heritage-container max-w-3xl">
          <p className="heritage-eyebrow-gold">Travel With Care</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">
            Protect the Stories That Brought You Here
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-heritage-deep-foreground/85">
            India's monuments, temples, and craft villages have survived centuries. Responsible
            tourism ensures every visit sustains local communities and preserves living history.
          </p>
        </div>
      </section>

      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RESPONSIBLE_PRINCIPLES.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length] ?? Leaf;
              return (
                <article key={item.number} className="heritage-card p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-2xl font-semibold text-heritage-gold">
                      {item.number}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold text-foreground">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-14 rounded-lg border border-border bg-secondary/70 p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold text-foreground">Ready for a mindful journey?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Browse site-specific etiquette guides across India or prepare your next visit plan.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-0">
              <Button asChild size="lg">
                <Link to="/explore">Explore Heritage Sites</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/visit">Plan a Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}