import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-emerald-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-2xl font-extrabold tracking-tight text-on-emerald">
            KJ Virtual CFO
          </p>
          <p className="mt-3 text-sm leading-relaxed text-on-emerald-muted">
            Chartered Accountant led financial systems and Virtual CFO and Virtual CEO services for
            SMEs, startups and growing businesses.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/services" className="text-sm text-on-emerald-muted hover:text-gold">
            Services
          </Link>
          <Link to="/about" className="text-sm text-on-emerald-muted hover:text-gold">
            About
          </Link>
          <Link to="/contact" className="text-sm text-on-emerald-muted hover:text-gold">
            Contact
          </Link>
        </nav>
      </div>
      <div className="border-t border-gold/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-on-emerald-muted">
            &copy; {new Date().getFullYear()} KJ Virtual CFO. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-on-emerald-muted hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-on-emerald-muted hover:text-gold">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
