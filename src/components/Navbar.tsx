import { useState } from "react";
import { EVENT } from "../data/tournamentData";
import { Shield, Menu, X, MessageCircle, Trophy } from "lucide-react";

interface NavbarProps {
  onOpenPosterModal: () => void;
}

export default function Navbar({ onOpenPosterModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Overview", href: "#overview" },
    { name: "Event Details", href: "#details" },
    { name: "Active Members", href: "#members" },
    { name: "Why Attend", href: "#highlights" },
    { name: "Venue Map", href: "#location" },
    { name: "Quick Contact", href: "#quick-contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-900/40 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand / Title Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-slate-950 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Trophy className="h-5 w-5 fill-slate-950 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-sm sm:text-base font-bold tracking-tight text-white uppercase">
                Knockout Football
              </span>
              <span className="rounded bg-yellow-500/20 px-1.5 py-0.5 text-[10px] font-extrabold text-yellow-400 border border-yellow-500/40">
                2026
              </span>
            </div>
            <p className="text-[11px] text-emerald-400/90 font-medium flex items-center gap-1">
              <Shield className="h-3 w-3" /> {EVENT.organizer}
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-emerald-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={onOpenPosterModal}
            className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-500 hover:text-white transition-all"
          >
            📜 View Original Poster
          </button>
          
          <a
            href="#members"
            className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg shadow-green-600/30 hover:bg-green-500 transition-all active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5 fill-current" />
            <span>Contact Active Members</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenPosterModal}
            className="sm:hidden rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-2.5 py-1 text-[11px] font-bold text-yellow-400"
          >
            Poster
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950 px-4 pt-2 pb-5 space-y-3">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 hover:text-emerald-400 transition-all text-center"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPosterModal();
              }}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-yellow-500/40 bg-yellow-500/10 py-2.5 text-xs font-bold text-yellow-300"
            >
              📜 View Official Event Poster Reference
            </button>
            <a
              href="#members"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/30"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Contact 27 Ward Active Members</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
