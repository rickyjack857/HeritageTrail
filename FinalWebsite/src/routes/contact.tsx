import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Globe, Info, Mail, Send, Share2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | HeritageTrail" },
      {
        name: "description",
        content: "Reach Team HeritageTrail with heritage suggestions or project questions through our demonstration contact form.",
      },
      { property: "og:title", content: "Contact Us | HeritageTrail" },
      {
        property: "og:description",
        content: "Contact form demonstration and project information for Team HeritageTrail.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please write a message of at least 10 characters.");
      return;
    }

    setError("");
    setSubmitted(true);
    toast.success("Demo contact form validated successfully.");
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  return (
    <div className="heritage-section">
      <div className="heritage-container grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="heritage-eyebrow">Get In Touch</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            Contact Team HeritageTrail
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Share a local heritage landmark suggestion, responsible tourism idea, or feedback on our
            college heritage project.
          </p>

          <div className="mt-6 rounded-lg border border-border bg-card p-6 shadow-xs sm:p-8">
            <div className="mb-6 flex items-start gap-3 rounded-md border border-heritage-gold/40 bg-heritage-gold-soft/50 p-3.5 text-xs leading-relaxed text-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p>
                <strong>Form Demonstration:</strong> Submissions are validated locally in your
                browser and are not sent to an external server or stored externally.
              </p>
            </div>

            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-3 text-primary">
                  <CheckCircle2 className="h-7 w-7" />
                  <h2 className="text-2xl font-semibold text-foreground">Message Validated (Demo)</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Thank you, <strong className="text-foreground">{fullName}</strong>. Your message
                  about <strong className="text-foreground">{subject || "HeritageTrail"}</strong>{" "}
                  passed form validation in this demonstration preview.
                </p>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Send Another Demo Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contactName" className="mb-1.5 block text-sm font-medium">
                      Full Name *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="heritage-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contactEmail" className="mb-1.5 block text-sm font-medium">
                      Email Address *
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="heritage-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contactSubject" className="mb-1.5 block text-sm font-medium">
                    Subject
                  </label>
                  <input
                    id="contactSubject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Suggest a heritage site or project feedback"
                    className="heritage-field"
                  />
                </div>

                <div>
                  <label htmlFor="contactMessage" className="mb-1.5 block text-sm font-medium">
                    Message *
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="heritage-field"
                  />
                </div>

                {error && <p className="text-xs text-destructive">{error}</p>}

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button type="submit" size="lg">
                    <Send className="h-4 w-4" />
                    Submit Demo
                  </Button>
                  <Button type="button" variant="outline" size="lg" onClick={resetForm}>
                    Reset
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:pt-12">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-2xl font-semibold text-foreground">Project Contact</h2>
            <p className="mt-2 text-xs text-muted-foreground">
              Reach HeritageTrail through email or our GitHub repository.
            </p>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Project Email</p>
                  <a href="mailto:rickyjack857@gmail.com" className="break-all text-primary hover:underline">rickyjack857@gmail.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p className="font-medium text-foreground">College</p>
                  <p className="text-muted-foreground">
                    Sri Krishna College of Engineering and Technology, Department of Computer Science.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Share2 className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Social Channels</p>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-xs">
                    <a href="https://github.com/rickyjack857/HeritageTrail" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">
                      GitHub · HeritageTrail
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}