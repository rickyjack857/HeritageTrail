import { createFileRoute } from "@tanstack/react-router";
import { Send, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { HERITAGE_SITES } from "@/data/heritage-sites";
import { saveFeedbackEntry, useHeritageStore } from "@/lib/heritage-store";

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Tourist Feedback | HeritageTrail" },
      {
        name: "description",
        content: "Rate your heritage experience and share written feedback on the HeritageTrail demo portal.",
      },
      { property: "og:title", content: "Tourist Feedback | HeritageTrail" },
      {
        property: "og:description",
        content: "Submit a star rating and visitor review for Indian heritage destinations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FeedbackPage,
});

function FeedbackPage() {
  const { feedback, user } = useHeritageStore();
  const [rating, setRating] = useState(5);
  const [name, setName] = useState(user?.mode === "member" ? user.name : "");
  const [email, setEmail] = useState(user?.mode === "member" ? user.email : "");
  const [siteName, setSiteName] = useState("Mysore Palace");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (comment.trim().length < 10) {
      setError("Please share at least 10 characters of feedback.");
      return;
    }

    setError("");
    saveFeedbackEntry({
      id: `fb-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      siteName,
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    });
    setComment("");
    toast.success("Thank you! Your demo feedback has been added.");
  };

  return (
    <div className="heritage-section">
      <div className="heritage-container grid gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="heritage-eyebrow">Visitor Reflections</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            Share Your Feedback
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Rate your visit experience and help fellow travellers discover respectful ways to
            explore India's monuments. Submitted feedback is stored locally in your browser for demo display.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 space-y-4 rounded-lg border border-border bg-card p-6 shadow-xs"
          >
            <div>
              <span className="mb-1.5 block text-sm font-medium">Star Rating *</span>
              <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`${value} star${value > 1 ? "s" : ""}`}
                    className="cursor-pointer p-1"
                  >
                    <Star
                      className={
                        value <= rating
                          ? "h-6 w-6 fill-heritage-gold text-heritage-gold"
                          : "h-6 w-6 text-border"
                      }
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm font-medium text-foreground">{rating} / 5</span>
              </div>
            </div>

            <div>
              <label htmlFor="fbName" className="mb-1.5 block text-sm font-medium">
                Your Name *
              </label>
              <input
                id="fbName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="heritage-field"
              />
            </div>

            <div>
              <label htmlFor="fbEmail" className="mb-1.5 block text-sm font-medium">
                Email Address *
              </label>
              <input
                id="fbEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="heritage-field"
              />
            </div>

            <div>
              <label htmlFor="fbSite" className="mb-1.5 block text-sm font-medium">
                Heritage Site Visited
              </label>
              <select
                id="fbSite"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="heritage-field"
              >
                {HERITAGE_SITES.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="HeritageTrail Portal">HeritageTrail Portal (General)</option>
              </select>
            </div>

            <div>
              <label htmlFor="fbComment" className="mb-1.5 block text-sm font-medium">
                Written Feedback *
              </label>
              <textarea
                id="fbComment"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us what stood out or how heritage sites can be better preserved..."
                className="heritage-field"
              />
            </div>

            {error && <p className="text-xs text-destructive">{error}</p>}

            <Button type="submit" size="lg" className="w-full">
              <Send className="h-4 w-4" />
              Submit Feedback
            </Button>
          </form>
        </div>

        <div>
          <h2 className="text-3xl font-semibold text-foreground">
            Recent Visitor Feedback ({feedback.length})
          </h2>
          <div className="mt-6 space-y-4">
            {feedback.map((entry) => (
              <article key={entry.id} className="rounded-lg border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{entry.name}</h3>
                    <p className="text-xs font-medium text-primary">{entry.siteName}</p>
                  </div>
                  <div className="flex items-center gap-0.5" aria-label={`Rated ${entry.rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={
                          star <= entry.rating
                            ? "h-4 w-4 fill-heritage-gold text-heritage-gold"
                            : "h-4 w-4 text-border"
                        }
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.comment}</p>
                <p className="mt-3 text-xs text-muted-foreground">{entry.date}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}