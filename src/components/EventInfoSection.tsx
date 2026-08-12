import { EVENT } from "../data/tournamentData";
import { Calendar, MapPin, Trophy, Ticket, Clock, Shield } from "lucide-react";

export default function EventInfoSection() {
  const cards = [
    {
      title: "DATE & SCHEDULE",
      value: EVENT.date,
      sub: "Saturday & Sunday Matches",
      icon: Calendar,
      accent: "border-emerald-500/40 bg-emerald-950/30 text-emerald-400",
      iconBg: "bg-emerald-500/20 text-emerald-400",
    },
    {
      title: "TOURNAMENT VENUE",
      value: EVENT.venue,
      sub: "Ground Location & Pitch",
      icon: MapPin,
      accent: "border-emerald-500/40 bg-emerald-950/30 text-emerald-400",
      iconBg: "bg-emerald-500/20 text-emerald-400",
    },
    {
      title: "COMPETITION FORMAT",
      value: EVENT.title,
      sub: "Single Elimination Knockout",
      icon: Trophy,
      accent: "border-emerald-500/40 bg-emerald-950/30 text-emerald-400",
      iconBg: "bg-emerald-500/20 text-emerald-400",
    },
    {
      title: "ENTRY REGISTRATION",
      value: EVENT.entryFee,
      sub: "Free Entry For Spectators & Community",
      icon: Ticket,
      accent: "border-yellow-500/60 bg-yellow-950/40 text-yellow-300 shadow-lg gold-border-glow",
      iconBg: "bg-yellow-500/30 text-yellow-300",
    },
  ];

  return (
    <section id="details" className="relative bg-slate-900/60 py-12 lg:py-16 border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            KEY EVENT DETAILS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">
            TOURNAMENT AT A GLANCE
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Everything you need to know about the two days football knockout event in 27 No. Ward.
          </p>
        </div>

        {/* 4 Cards Grid - Mobile Friendly */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {cards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${card.accent}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl font-bold ${card.iconBg}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {card.title}
                </h3>
                <p className="text-xl font-extrabold text-white leading-tight mb-2">
                  {card.value}
                </p>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3 text-emerald-400" />
                  <span>{card.sub}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
