import { EVENT } from "../data/tournamentData";
import { Trophy, Flame, Ticket, Eye, ShieldAlert, Sparkles, Phone, MessageCircle } from "lucide-react";

interface TournamentHighlightProps {
  onOpenPosterModal: () => void;
}

export default function TournamentHighlight({ onOpenPosterModal }: TournamentHighlightProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 border-b border-slate-900">
      {/* Visual Accent Lighting */}
      <div className="absolute top-1/2 left-0 h-64 w-64 -translate-y-1/2 bg-emerald-600/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 h-64 w-64 -translate-y-1/2 bg-yellow-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/50 p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden">
          {/* Background Stadium Grid Accent */}
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-yellow-500/20 px-3.5 py-1 text-xs font-bold text-yellow-300 border border-yellow-500/40">
                <Flame className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span>EXCITING LOCAL CHAMPIONSHIP</span>
              </div>

              <h2 className="font-heading text-4xl sm:text-6xl font-black italic uppercase text-white tracking-tight leading-none">
                GET READY FOR <span className="text-green-500">TWO DAYS</span> OF FOOTBALL!
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Join the football excitement at <strong className="text-white">{EVENT.venue}</strong> on{" "}
                <strong className="text-green-400 font-bold">{EVENT.date}</strong>. Organized by{" "}
                <strong className="text-yellow-400 font-bold">{EVENT.organizer}</strong> for local football enthusiasts, supporters, and players.
              </p>

              {/* No Entry Fee Highlight Box */}
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border-2 border-yellow-500/60 bg-yellow-500/10 p-4 gold-border-glow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500 text-slate-950 font-black shrink-0 shadow-md">
                  <Ticket className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
                    ADMISSION & REGISTRATION
                  </span>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight">
                    {EVENT.entryFee}
                  </h4>
                  <p className="text-xs text-slate-300">
                    Open for everyone! Come with family & friends to cheer for your local teams.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#members"
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-black text-white hover:bg-green-500 transition-all shadow-lg shadow-green-600/30 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4 fill-current" />
                  <span>Contact Active Members</span>
                </a>

                <button
                  onClick={onOpenPosterModal}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-bold text-slate-200 hover:border-yellow-500 hover:text-yellow-300 transition-all"
                >
                  <Eye className="h-4 w-4 text-yellow-400" />
                  <span>View Official Event Poster</span>
                </button>
              </div>
            </div>

            {/* Right Visual / Poster Showcase Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group w-full max-w-sm">
                {/* Glowing Outer Card Frame */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-yellow-500 opacity-30 blur-lg group-hover:opacity-60 transition duration-500" />

                <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl text-center">
                  {/* Badge */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                    <span className="text-xs font-extrabold uppercase text-emerald-400 flex items-center gap-1">
                      <Trophy className="h-3.5 w-3.5 text-yellow-400" /> OFFICIAL ANNOUNCEMENT
                    </span>
                    <span className="rounded bg-yellow-500/20 px-2 py-0.5 text-[10px] font-black text-yellow-300 border border-yellow-500/40">
                      2026
                    </span>
                  </div>

                  {/* Poster Thumbnail Card */}
                  <div 
                    onClick={onOpenPosterModal}
                    className="relative cursor-pointer overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2 group-hover:scale-[1.02] transition-transform duration-300"
                  >
                    <div className="aspect-[3/4] w-full rounded-lg bg-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                      {/* Football & Stadium Graphic Background */}
                      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950/80 to-slate-950 opacity-90" />
                      
                      <div className="relative z-10 space-y-2 text-center">
                        <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 shadow-inner">
                          <Trophy className="h-8 w-8 text-yellow-400" />
                        </div>
                        <p className="font-display text-2xl font-bold uppercase text-white leading-none">
                          TWO DAYS KNOCKOUT
                        </p>
                        <p className="font-display text-xl font-bold text-yellow-400 uppercase">
                          FOOTBALL TOURNAMENT
                        </p>
                        <p className="text-xs font-bold text-slate-300">
                          15 & 16 AUGUST 2026
                        </p>
                        <p className="text-[11px] text-emerald-400 font-semibold">
                          Haritaki Bagan Lane
                        </p>

                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1 rounded-md bg-yellow-500 text-slate-950 px-2.5 py-1 text-[11px] font-black uppercase shadow">
                            <Eye className="h-3 w-3" /> Click to Expand Poster
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-3 italic">
                    Tap above to view full poster image with 9 active member details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
