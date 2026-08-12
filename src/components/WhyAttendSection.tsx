import { HIGHLIGHTS } from "../data/tournamentData";
import { Trophy, Shield, Users, Sparkles, Flame } from "lucide-react";

export default function WhyAttendSection() {
  return (
    <section id="highlights" className="relative bg-slate-900/40 py-16 lg:py-20 border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
            WHY ATTEND THE TOURNAMENT
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black italic text-white uppercase tracking-tight mt-2">
            EXPERIENCE THE <span className="text-green-500 italic">FOOTBALL THRILL</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            A high-energy community sports festival celebrating football talent, sportsmanship, and neighborhood pride in 27 No. Ward.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-white/10 bg-slate-900 p-6 transition-all duration-200 hover:border-green-500/50 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 text-3xl flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/20 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>

              <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-yellow-400 mb-2">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.desc}
              </p>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-green-400">
                <span>15th & 16th Aug 2026</span>
                <span>Haritaki Bagan Lane</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
