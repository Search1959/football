import { EVENT } from "../data/tournamentData";
import { MapPin, Navigation, ExternalLink, ShieldCheck, Compass, Map } from "lucide-react";

export default function LocationSection() {
  const eventLocation = EVENT.venue;
  const googleMapsUrl = EVENT.googleMapsSearchUrl;

  return (
    <section id="location" className="relative bg-slate-950 py-16 lg:py-24 border-b border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
            TOURNAMENT VENUE
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black italic text-white uppercase tracking-tight mt-2 flex items-center justify-center gap-2">
            <MapPin className="h-8 w-8 text-green-400 fill-green-400/20" />
            <span>FIND US AT <span className="text-green-500">{eventLocation.toUpperCase()}</span></span>
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Located at Haritaki Bagan Lane, 27 No. Ward. Easily accessible for spectators, supporters, and visiting football teams.
          </p>
        </div>

        {/* Location Showcase Card */}
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Map Placeholder Graphic & Info */}
            <div className="lg:col-span-7 relative p-8 sm:p-10 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/40 flex flex-col justify-between">
              {/* Background Field Lines Pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>27 No. Ward Community Ground</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
                  {eventLocation}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Join us live on <strong className="text-yellow-400">{EVENT.date}</strong>. Look out for tournament banners, floodlights, and active member help desks at the ground entry!
                </p>

                <div className="space-y-2 pt-2 text-xs text-slate-400 font-medium">
                  <p className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <strong>Ward Area:</strong> 27 No. Ward
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <strong>Matches Start:</strong> Morning to Evening Sessions
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <strong>Spectator Entry:</strong> Free For All
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-8">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-green-600/30 hover:bg-green-500 active:scale-95 transition-all"
                >
                  <Navigation className="h-4 w-4 fill-current" />
                  <span>OPEN LOCATION IN GOOGLE MAPS</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Visual Location Card Right */}
            <div className="lg:col-span-5 p-8 bg-slate-950 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-center text-center space-y-4">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/30 text-emerald-400 shadow-inner">
                <Compass className="h-10 w-10 text-emerald-400 animate-pulse-subtle" />
              </div>

              <div>
                <h4 className="font-heading text-lg font-bold text-white uppercase">
                  Need Venue Directions?
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Call any of our active 27 Ward members for quick assistance on ground directions or parking guidance.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#members"
                  className="inline-flex items-center justify-center gap-2 w-full rounded-xl border border-slate-700 bg-slate-900 py-3 text-xs font-bold text-slate-200 hover:border-emerald-500 hover:text-white transition-all"
                >
                  <span>Contact On-Ground Members</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
