import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LAB_MILESTONES, TEAM_MEMBERS } from "@/data/heritage-sites";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | HeritageTrail" },
      {
        name: "description",
        content: "Learn about HeritageTrail's mission, responsible tourism goals, and the student team at Sri Krishna College of Engineering and Technology.",
      },
      { property: "og:title", content: "About Us | HeritageTrail" },
      {
        property: "og:description",
        content: "Purpose, mission, objectives, and team members behind the HeritageTrail portal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="heritage-band-dark py-16 sm:py-24">
        <div className="heritage-container max-w-3xl">
          <p className="heritage-eyebrow-gold">About HeritageTrail</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">
            Connecting Curious Travellers With Living History
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-heritage-deep-foreground/85">
            HeritageTrail is a Local Heritage Discovery and Responsible Tourism Portal built to help
            visitors learn before they travel, plan respectful visits, and protect India's cultural landmarks.
          </p>
        </div>
      </section>

      <section className="heritage-section">
        <div className="heritage-container space-y-16">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <Compass className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-2xl font-semibold text-foreground">Our Mission</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Make authentic historical context, site timings, and local craft villages easy to
                discover in one calm, reliable portal.
              </p>
            </div>
            <div>
              <ShieldCheck className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-2xl font-semibold text-foreground">Key Objectives</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Combine destination exploration, visit planning, pass estimation, and site-specific
                preservation etiquette before every trip.
              </p>
            </div>
            <div>
              <HeartHandshake className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-2xl font-semibold text-foreground">Community Benefits</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Encourage mindful footfall, cleaner monuments, and direct support for certified
                local guides and traditional artisans.
              </p>
            </div>
          </div>

          <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-2">
            <div>
              <p className="heritage-eyebrow">College Project</p>
              <h2 className="mt-2 text-3xl font-semibold text-foreground">
                Team HeritageTrail (Team 10)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Developed by students at Sri Krishna College of Engineering and Technology,
                Department of Computer Science.
              </p>

              <div className="mt-6 overflow-hidden rounded-lg border border-border bg-card">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/70 text-xs uppercase tracking-wider text-primary">
                      <th className="px-4 py-3 font-semibold">Team Member</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {TEAM_MEMBERS.map((member) => (
                      <tr key={member.regNo}>
                        <td className="px-4 py-3 font-medium text-foreground">{member.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-secondary/50 p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
                <GraduationCap className="h-5 w-5 text-primary" />
                Laboratory Development Milestones
              </h2>
              <ol className="mt-5 space-y-4 text-sm text-foreground">
                {LAB_MILESTONES.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <Button asChild>
                  <Link to="/contact">Contact Team HeritageTrail</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}