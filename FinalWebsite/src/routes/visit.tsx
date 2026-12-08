import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { VisitBillingCalculator } from "@/components/VisitBillingCalculator";
import { SiteVisual } from "@/components/SiteVisual";
import { Button } from "@/components/ui/button";
import { HERITAGE_SITES } from "@/data/heritage-sites";
import {
  generateBookingRef,
  saveDemoBooking,
  useHeritageStore,
  type DemoBooking,
} from "@/lib/heritage-store";

interface VisitSearch {
  site?: string;
}

export const Route = createFileRoute("/visit")({
  validateSearch: (search: Record<string, unknown>): VisitSearch => {
    if (typeof search["site"] === "string" && search["site"]) {
      return { site: search["site"] };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Plan Your Visit & Billing | HeritageTrail" },
      {
        name: "description",
        content: "Plan a responsible heritage visit, preview simulated slot availability, receive a demo booking reference, and estimate pass costs.",
      },
      { property: "og:title", content: "Plan Your Visit & Billing | HeritageTrail" },
      {
        property: "og:description",
        content: "Validated heritage visit planner and pass billing calculator for Indian heritage destinations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisitPage,
});

interface FormErrors {
  visitorName?: string;
  email?: string;
  mobile?: string;
  siteSlug?: string;
  visitDate?: string;
  visitors?: string;
  agreed?: string;
}

function VisitPage() {
  const { site: preselectedSlug } = Route.useSearch();
  const { user } = useHeritageStore();

  const defaultSite = HERITAGE_SITES.some((s) => s.slug === preselectedSlug)
    ? (preselectedSlug ?? "")
    : "";

  const [visitorName, setVisitorName] = useState(user?.mode === "member" ? user.name : "");
  const [email, setEmail] = useState(user?.mode === "member" ? user.email : "");
  const [mobile, setMobile] = useState(user?.mobile ?? "");
  const [siteSlug, setSiteSlug] = useState(defaultSite);
  const [visitDate, setVisitDate] = useState("");
  const [visitors, setVisitors] = useState("2");
  const [visitorCategory, setVisitorCategory] = useState<"Student" | "Family" | "Other">("Student");
  const [specialRequest, setSpecialRequest] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<DemoBooking | null>(null);

  const selectedSite = HERITAGE_SITES.find((s) => s.slug === siteSlug);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = visitorName.trim();
    const trimmedEmail = email.trim();
    const trimmedMobile = mobile.trim();
    const count = Number.parseInt(visitors, 10);

    if (trimmedName.length < 3 || trimmedName.length > 50) {
      nextErrors.visitorName = "Enter a full name between 3 and 50 characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!/^[0-9]{10}$/.test(trimmedMobile)) {
      nextErrors.mobile = "Enter a valid 10-digit mobile number.";
    }
    if (!selectedSite) {
      nextErrors.siteSlug = "Please select a heritage destination.";
    }
    if (!visitDate) {
      nextErrors.visitDate = "Please choose a visit date.";
    }
    if (!Number.isInteger(count) || count < 1 || count > 10) {
      nextErrors.visitors = "Number of visitors must be between 1 and 10.";
    }
    if (!agreed) {
      nextErrors.agreed = "Please confirm you will follow responsible tourism guidelines.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedSite) return;

    const booking: DemoBooking = {
      refNumber: generateBookingRef(),
      visitorName: trimmedName,
      email: trimmedEmail,
      mobile: trimmedMobile,
      siteSlug: selectedSite.slug,
      siteName: selectedSite.name,
      visitDate,
      visitors: count,
      visitorCategory,
      createdAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      ...(specialRequest.trim() ? { specialRequest: specialRequest.trim() } : {}),
    };

    saveDemoBooking(booking);
    setConfirmed(booking);
    toast.success(`Demo visit plan confirmed: ${booking.refNumber}`);
  };

  const resetForm = () => {
    setVisitorName("");
    setEmail("");
    setMobile("");
    setSiteSlug("");
    setVisitDate("");
    setVisitors("2");
    setVisitorCategory("Student");
    setSpecialRequest("");
    setAgreed(false);
    setErrors({});
    setConfirmed(null);
  };

  return (
    <div className="heritage-section">
      <div className="heritage-container space-y-12">
        <div className="max-w-2xl">
          <p className="heritage-eyebrow">Visit Planning & Pass Estimate</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            Plan a Thoughtful Heritage Visit
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Prepare your itinerary, review simulated slot availability, and estimate monument passes.
            All bookings created here are clearly labelled demonstration records saved in your browser.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr]">
          <section className="rounded-lg border border-border bg-card p-6 shadow-xs sm:p-8">
            <div className="mb-6 flex items-start gap-3 rounded-md border border-heritage-gold/40 bg-heritage-gold-soft/50 p-3.5 text-sm text-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p>
                <strong>Simulated Booking Demo:</strong> Submitting this form generates a demonstration
                reference number for project presentation. No live ticket or payment is processed.
              </p>
            </div>

            {confirmed ? (
              <div className="space-y-6 py-2">
                <div className="flex items-center gap-3 text-primary">
                  <CheckCircle2 className="h-8 w-8 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Simulated Booking Confirmed
                    </p>
                    <h2 className="text-3xl font-semibold text-foreground">
                      Reference: {confirmed.refNumber}
                    </h2>
                  </div>
                </div>

                <dl className="grid gap-4 rounded-md border border-border bg-secondary/50 p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">Heritage Site</dt>
                    <dd className="font-semibold text-foreground">{confirmed.siteName}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Visit Date</dt>
                    <dd className="font-semibold text-foreground">{confirmed.visitDate}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Visitor Name</dt>
                    <dd className="font-semibold text-foreground">{confirmed.visitorName}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Group Size & Category</dt>
                    <dd className="font-semibold text-foreground">
                      {confirmed.visitors} visitor(s) · {confirmed.visitorCategory}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Email</dt>
                    <dd className="font-medium text-foreground">{confirmed.email}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Mobile</dt>
                    <dd className="font-medium text-foreground">{confirmed.mobile}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <Link to="/dashboard">View in Dashboard</Link>
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Plan Another Visit
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="visitorName" className="mb-1.5 block text-sm font-medium">
                      Visitor Full Name *
                    </label>
                    <input
                      id="visitorName"
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Enter your full name"
                      className="heritage-field"
                    />
                    {errors.visitorName && (
                      <p className="mt-1 text-xs text-destructive">{errors.visitorName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="visitorEmail" className="mb-1.5 block text-sm font-medium">
                      Email Address *
                    </label>
                    <input
                      id="visitorEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="heritage-field"
                    />
                    {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="visitorMobile" className="mb-1.5 block text-sm font-medium">
                      Mobile Number (10 digits) *
                    </label>
                    <input
                      id="visitorMobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                      placeholder="9876543210"
                      className="heritage-field"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-destructive">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="visitSite" className="mb-1.5 block text-sm font-medium">
                      Selected Heritage Site *
                    </label>
                    <select
                      id="visitSite"
                      value={siteSlug}
                      onChange={(e) => setSiteSlug(e.target.value)}
                      className="heritage-field"
                    >
                      <option value="">Choose a heritage site</option>
                      {HERITAGE_SITES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name} ({s.state})
                        </option>
                      ))}
                    </select>
                    {errors.siteSlug && (
                      <p className="mt-1 text-xs text-destructive">{errors.siteSlug}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="visitDate" className="mb-1.5 block text-sm font-medium">
                      Visit Date *
                    </label>
                    <input
                      id="visitDate"
                      type="date"
                      min="2026-01-01"
                      max="2027-12-31"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="heritage-field"
                    />
                    {errors.visitDate && (
                      <p className="mt-1 text-xs text-destructive">{errors.visitDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="visitorCount" className="mb-1.5 block text-sm font-medium">
                      Visitors (1–10) *
                    </label>
                    <input
                      id="visitorCount"
                      type="number"
                      min={1}
                      max={10}
                      value={visitors}
                      onChange={(e) => setVisitors(e.target.value)}
                      className="heritage-field"
                    />
                    {errors.visitors && (
                      <p className="mt-1 text-xs text-destructive">{errors.visitors}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="visitorCategory" className="mb-1.5 block text-sm font-medium">
                      Visitor Category *
                    </label>
                    <select
                      id="visitorCategory"
                      value={visitorCategory}
                      onChange={(e) =>
                        setVisitorCategory(e.target.value as "Student" | "Family" | "Other")
                      }
                      className="heritage-field"
                    >
                      <option value="Student">Student</option>
                      <option value="Family">Family</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="specialRequest" className="mb-1.5 block text-sm font-medium">
                    Special Request (optional, max 200 chars)
                  </label>
                  <textarea
                    id="specialRequest"
                    rows={2}
                    maxLength={200}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder="Accessibility assistance, student group note, or guide language preference..."
                    className="heritage-field"
                  />
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-2.5 text-sm">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-primary"
                    />
                    <span>
                      I agree to avoid littering, respect local culture, and protect historical monuments.
                    </span>
                  </label>
                  {errors.agreed && <p className="mt-1 text-xs text-destructive">{errors.agreed}</p>}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button type="submit" size="lg">
                    <CalendarCheck className="h-4 w-4" />
                    Confirm Demo Visit Plan
                  </Button>
                  <Button type="button" variant="outline" size="lg" onClick={resetForm}>
                    Reset Form
                  </Button>
                </div>
              </form>
            )}
          </section>

          <aside className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6 shadow-xs">
              <h2 className="text-2xl font-semibold text-foreground">Slot Availability Demo</h2>
              {selectedSite ? (
                <div className="mt-4 space-y-4">
                  <SiteVisual site={selectedSite} className="aspect-16/10 w-full rounded-md" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {selectedSite.category} · {selectedSite.city}
                    </p>
                    <h3 className="text-2xl font-semibold text-foreground">{selectedSite.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{selectedSite.visitingHours}</p>
                  </div>
                  <div className="rounded-md bg-secondary/70 p-3 text-sm">
                    <p className="font-medium text-primary">
                      {visitDate ? `Slots available on ${visitDate} (Demo status)` : "Select a date to check demo slots"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Morning visits before 10:00 AM are quieter and ideal for photography.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Select a destination in the form to preview its visiting hours, sample tariff,
                  and simulated slot availability.
                </p>
              )}
            </div>

            <div className="heritage-band-dark rounded-lg p-6">
              <h3 className="flex items-center gap-2 text-2xl font-semibold">
                <ShieldCheck className="h-5 w-5 text-heritage-gold" />
                Before You Travel
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-heritage-deep-foreground/85">
                <li>Carry valid photo ID for student or domestic passes.</li>
                <li>Bring a reusable water bottle—avoid single-use plastic.</li>
                <li>Hire certified local guides to support regional livelihoods.</li>
              </ul>
            </div>
          </aside>
        </div>

        <VisitBillingCalculator />
      </div>
    </div>
  );
}