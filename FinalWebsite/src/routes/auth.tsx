import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Info, LogIn, UserCheck, UserPlus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { loginDemoAccount, registerDemoAccount } from "@/lib/auth";
import { HERITAGE_CATEGORIES, HERITAGE_STATES } from "@/data/heritage-sites";
import { setDemoUser, useHeritageStore } from "@/lib/heritage-store";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In or Register | HeritageTrail" },
      {
        name: "description",
        content: "Demonstration login, registration, and guest browsing for the HeritageTrail visitor dashboard.",
      },
      { property: "og:title", content: "Sign In or Register | HeritageTrail" },
      {
        property: "og:description",
        content: "Access your saved heritage sites, visit plans, and dashboard in demo or guest mode.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

interface AuthErrors {
  name?: string;
  email?: string;
  mobile?: string;
  password?: string;
  confirmPassword?: string;
  account?: string;
}

function AuthPage() {
  const navigate = useNavigate();
  const { user } = useHeritageStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: AuthErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedMobile = mobile.trim();

    if (mode === "register" && trimmedName.length < 3) {
      nextErrors.name = "Enter your full name (at least 3 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (mode === "register" && !/^[0-9]{10}$/.test(trimmedMobile)) {
      nextErrors.mobile = "Enter a valid 10-digit mobile number.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (mode === "register" && password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      if (mode === "register") {
        await registerDemoAccount({ name: trimmedName, email: trimmedEmail, mobile: trimmedMobile,
          ...(location ? { location } : {}), ...(category ? { category } : {}) }, password, confirmPassword);
        setMode("login");
        setName("");
        setMobile("");
        setLocation("");
        setCategory("");
        toast.success("Registration successful. You can now login.");
      } else {
        const profile = await loginDemoAccount(trimmedEmail, password);
        setDemoUser(profile);
        toast.success("Signed in to demo session!");
        void navigate({ to: "/dashboard" });
      }
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setErrors({ account: error instanceof Error ? error.message : "Unable to access this demo session. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const continueAsGuest = () => {
    setDemoUser({ name: "Guest", email: "guest@heritagetrail.demo", mode: "guest" });
    toast("Browsing in guest mode");
    void navigate({ to: "/dashboard" });
  };

  const signOut = () => {
    setDemoUser(null);
    toast("Signed out of demo session");
  };

  return (
    <div className="heritage-section">
      <div className="heritage-container max-w-xl">
        <div className="text-center">
          <p className="heritage-eyebrow">Visitor Access</p>
          <h1 className="mt-2 text-4xl font-semibold text-foreground sm:text-5xl">
            {mode === "login" ? "Welcome Back" : "Create Demo Profile"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Save favourite monuments, track recently viewed guides, and manage visit plans.
          </p>
        </div>

        <div className="mt-8 rounded-lg border border-border bg-card p-6 shadow-xs sm:p-8">
          <div className="mb-6 flex items-start gap-3 rounded-md border border-heritage-gold/40 bg-heritage-gold-soft/50 p-3.5 text-xs leading-relaxed text-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p>
              <strong>Demonstration Authentication Only:</strong> Use a made-up password, not a real one. Demo accounts last in this tab until it closes;
              only a salted password verifier is kept for the session, never your password.
            </p>
          </div>

          {user && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-secondary/60 p-4 text-sm">
              <div>
                <p className="font-semibold text-foreground">Signed in as {user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={signOut}>
                Sign Out
              </Button>
            </div>
          )}

          <div className="grid grid-cols-2 rounded-md bg-secondary p-1 text-sm font-medium">
            <Button
              variant="ghost"
              disabled={submitting}
              type="button"
              onClick={() => {
                setMode("login");
                setErrors({});
              }}
              className={
                mode === "login"
                  ? "cursor-pointer rounded-sm bg-card py-2 text-primary shadow-xs"
                  : "cursor-pointer py-2 text-muted-foreground hover:text-foreground"
              }
            >
              Login
            </Button>
            <Button
              variant="ghost"
              disabled={submitting}
              type="button"
              onClick={() => {
                setMode("register");
                setErrors({});
              }}
              className={
                mode === "register"
                  ? "cursor-pointer rounded-sm bg-card py-2 text-primary shadow-xs"
                  : "cursor-pointer py-2 text-muted-foreground hover:text-foreground"
              }
            >
              Register
            </Button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {mode === "register" && (
              <div>
                <label htmlFor="authName" className="mb-1.5 block text-sm font-medium">
                  Full Name *
                </label>
                <input
                  id="authName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="heritage-field"
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
            )}

            <div>
              <label htmlFor="authEmail" className="mb-1.5 block text-sm font-medium">
                Email Address *
              </label>
              <input
                id="authEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.edu"
                className="heritage-field"
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>

            {mode === "register" && (
              <div>
                <label htmlFor="authMobile" className="mb-1.5 block text-sm font-medium">
                  Mobile Number (10 digits) *
                </label>
                <input
                  id="authMobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="heritage-field"
                />
                {errors.mobile && <p className="mt-1 text-xs text-destructive">{errors.mobile}</p>}
              </div>
            )}

            <div>
              <label htmlFor="authPassword" className="mb-1.5 block text-sm font-medium">
                Password (min 6 characters) *
              </label>
              <div className="relative">
                <input
                  id="authPassword"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="heritage-field pr-10"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-destructive">{errors.password}</p>
              )}
            </div>

            {mode === "register" && (
              <>
                <div>
                  <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium">Confirm Password *</label>
                  <input id="confirmPassword" type={showPassword ? "text" : "password"} value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)} className="heritage-field" autoComplete="new-password" />
                  {errors.confirmPassword && <p role="alert" className="mt-1 text-xs text-destructive">{errors.confirmPassword}</p>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="profileLocation" className="mb-1.5 block text-sm font-medium">Preferred Location</label>
                    <select id="profileLocation" className="heritage-field" value={location} onChange={(e) => setLocation(e.target.value)}>
                      <option value="">Choose a location</option>
                      {HERITAGE_STATES.map((state) => <option key={state}>{state}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="profileCategory" className="mb-1.5 block text-sm font-medium">Heritage Category</label>
                    <select id="profileCategory" className="heritage-field" value={category} onChange={(e) => setCategory(e.target.value)}>
                      <option value="">Choose a category</option>
                      {HERITAGE_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </div>
                </div>
              </>
            )}
            {errors.account && <p role="alert" className="text-sm text-destructive">{errors.account}</p>}
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {mode === "login" ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              {submitting ? "Please wait…" : mode === "login" ? "Sign In (Demo)" : "Register (Demo)"}
            </Button>
          </form>

          <div className="mt-6 border-t border-border pt-5">
            <Button type="button" variant="outline" onClick={continueAsGuest} disabled={submitting} className="w-full">
              <UserCheck className="h-4 w-4" />
              Continue as Guest
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}