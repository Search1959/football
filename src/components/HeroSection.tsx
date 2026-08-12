import { EVENT, MEMBERS, getWhatsAppUrl } from "../data/tournamentData";
import { Calendar, MapPin, Sparkles, MessageCircle, Phone, Trophy, Ticket, ShieldCheck, CheckCircle2 } from "lucide-react";
import PosterVisualCard from "./PosterVisualCard";

interface HeroSectionProps {
  onOpenPosterModal: () => void;
}

export default function HeroSection({ onOpenPosterModal }: HeroSectionProps) {
  // First member as quick WhatsApp target
  const primaryMember = MEMBERS[0];
  const primaryWhatsAppUrl = getWhatsAppUrl(primaryMember.name, primaryMember.phone);

  return (
    <section id="overview" className="relative overflow-hidden bg-slate-950 py-10 lg:py-16 border-b border-white/10">
      {/* Background Radial Glow Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-30 vibrant-radial-glow" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TWO PART HERO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* PART 1: LEFT CONTENT & ACTION COLUMN (7 Cols on LG) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Organizer Tag Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-slate-900/90 px-4 py-1.5 text-xs sm:text-sm font-bold text-yellow-400 uppercase tracking-wider shadow-lg">
              <ShieldCheck className="h-4 w-4 text-green-400" />
              <span>{EVENT.organizer} Presents</span>
              <span className="h-2 w-2 rounded-full bg-green-500 animate-ping" />
            </div>

            {/* Main Title & Headline */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black italic tracking-tighter leading-none text-white drop-shadow-2xl">
                TWO DAYS KNOCKOUT <br />
                <span className="text-green-500 font-black italic">
                  FOOTBALL TOURNAMENT
                </span>
              </h1>

              <p className="text-lg sm:text-2xl font-extrabold text-white/90 tracking-tight">
                {EVENT.year} • {EVENT.venue.toUpperCase()}
              </p>
            </div>

            {/* Prominent Badges - Date & No Entry Fee */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {/* Rotated Yellow NO ENTRY FEES Pill */}
              <div className="bg-yellow-400 text-black px-5 py-2.5 rounded-full font-black text-xl rotate-1 shadow-xl inline-block border-2 border-slate-950">
                🎟 {EVENT.entryFee.toUpperCase()}
              </div>

              {/* Skewed Green Date Badge */}
              <div className="text-base sm:text-lg font-black bg-green-600 text-white px-4 py-2.5 rounded-xl vibrant-badge-skew shadow-lg uppercase border border-green-400/40">
                📅 {EVENT.date}
              </div>
            </div>

            {/* Venue Box */}
            <div className="bg-slate-900/90 border border-green-500/30 p-4 rounded-2xl shadow-xl max-w-xl mx-auto lg:mx-0">
              <p className="text-sm sm:text-base text-slate-200 font-semibold flex items-center justify-center lg:justify-start gap-2">
                <MapPin className="h-5 w-5 text-green-400 shrink-0" />
                <span>Venue: <strong className="text-white">{EVENT.venue}</strong>, Kolkata</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {EVENT.tagline}
              </p>
            </div>

            {/* Key Feature Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl">
                <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                <span>No Entry Fees</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl">
                <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                <span>Knockout Matches</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl col-span-2 sm:col-span-1">
                <CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />
                <span>9 Active Members</span>
              </div>
            </div>

            {/* Primary Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2 max-w-xl mx-auto lg:mx-0">
              <a
                href="#members"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-green-600 px-6 py-3.5 text-sm sm:text-base font-black text-white shadow-xl shadow-green-600/30 hover:bg-green-500 active:scale-95 transition-all"
              >
                <Phone className="h-5 w-5 fill-current" />
                <span>📲 CONTACT FOR DETAILS</span>
              </a>

              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl border-2 border-[#25D366] bg-slate-900/90 px-6 py-3.5 text-sm sm:text-base font-bold text-[#25D366] hover:bg-[#25D366] hover:text-slate-950 transition-all active:scale-95 shadow-lg"
              >
                <MessageCircle className="h-5 w-5 fill-current" />
                <span>💬 WHATSAPP A MEMBER</span>
              </a>
            </div>
          </div>

          {/* PART 2: RIGHT PROMINENT POSTER SHOWCASE COLUMN (5 Cols on LG) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-md mx-auto">
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-yellow-400 uppercase tracking-wider px-1">
                <span className="flex items-center gap-1.5">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  <span>PROMINENT EVENT POSTER</span>
                </span>
                <span className="text-slate-400 font-normal">Tap to expand</span>
              </div>

              {/* Prominent Poster Card Container */}
              <PosterVisualCard
                onZoom={onOpenPosterModal}
                isCompact={false}
                className="gold-border-glow shadow-2xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

