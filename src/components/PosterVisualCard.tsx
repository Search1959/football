import React from "react";
import { EVENT, MEMBERS, getWhatsAppUrl, getCallUrl } from "../data/tournamentData";
import { ZoomIn, MessageCircle, Phone, MapPin, Trophy, ShieldCheck } from "lucide-react";

interface PosterVisualCardProps {
  onZoom?: () => void;
  className?: string;
  isCompact?: boolean;
}

export default function PosterVisualCard({ onZoom, className = "", isCompact = false }: PosterVisualCardProps) {
  return (
    <div className={`relative group rounded-2xl overflow-hidden border-2 border-yellow-500/70 bg-slate-900 shadow-2xl transition-all duration-300 hover:border-yellow-400 hover:shadow-yellow-500/20 ${className}`}>
      {/* Top Banner Tag */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 px-4 py-2 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between shadow-md">
        <span className="flex items-center gap-1.5">
          <Trophy className="h-4 w-4 text-slate-950" />
          <span>OFFICIAL TOURNAMENT POSTER</span>
        </span>
        <span className="bg-slate-950 text-yellow-300 px-2 py-0.5 rounded text-[10px] font-extrabold tracking-widest">
          2026
        </span>
      </div>

      {/* Main Poster Body - Styled like physical stadium poster */}
      <div className="relative p-4 sm:p-6 bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950 overflow-hidden">
        {/* Background Stadium Glow & Pitch Lights */}
        <div className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-500/30 via-emerald-600/20 to-transparent" />
        <div className="absolute top-2 left-2 right-2 h-20 bg-gradient-to-b from-yellow-400/10 to-transparent blur-md pointer-events-none" />

        <div className="relative z-10 text-center space-y-4">
          {/* Header Ribbon with No Entry Fees */}
          <div className="flex items-center justify-between gap-2 border-b border-yellow-500/30 pb-3">
            <span className="bg-yellow-400 text-slate-950 px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-black uppercase tracking-tight shadow">
              🎟 NO ENTRY FEES
            </span>
            <span className="text-yellow-400 font-extrabold text-xs sm:text-sm flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-green-400" />
              <span>27 No. Ward</span>
            </span>
          </div>

          {/* Curving Curved Championship Title */}
          <div className="py-1">
            <h3 className="font-display text-2xl sm:text-3xl font-black italic tracking-tight text-yellow-400 leading-tight drop-shadow-[0_2px_10px_rgba(234,179,8,0.4)]">
              TWO DAYS KNOCKOUT FOOTBALL TOURNAMENT
            </h3>
            
            <div className="mt-2 inline-flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 bg-slate-950/80 border border-green-500/40 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-inner">
              <span className="text-green-400 font-extrabold">📅 {EVENT.date}</span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="text-yellow-300 font-bold flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-red-400" /> {EVENT.venue}
              </span>
            </div>
          </div>

          {/* Central Football Graphic */}
          <div className="relative py-1 flex items-center justify-center">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/40 border-2 border-white animate-pulse">
              <span className="text-xl">⚽</span>
            </div>
          </div>

          {/* Active Members Grid Preview */}
          <div className="space-y-2 pt-1">
            <p className="text-[11px] font-black uppercase tracking-wider text-green-400 bg-green-950/80 border border-green-500/30 py-1 rounded-lg">
              👥 27 NO. WARD ACTIVE MEMBERS DIRECTORY
            </p>

            <div className={`grid gap-2 text-left ${isCompact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'}`}>
              {MEMBERS.slice(0, isCompact ? 6 : 9).map((m) => {
                const waUrl = getWhatsAppUrl(m.name, m.phone);
                return (
                  <div 
                    key={m.id}
                    className="p-2 rounded-lg bg-slate-950/90 border border-slate-800 hover:border-green-500/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-[11px] font-bold text-white truncate leading-tight">
                        {m.name}
                      </p>
                      <p className="text-[10px] font-mono font-bold text-green-400">
                        {m.phone}
                      </p>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 flex items-center justify-center gap-1 rounded bg-[#25D366] px-1.5 py-0.5 text-[10px] font-black text-slate-950 hover:bg-green-400 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MessageCircle className="h-2.5 w-2.5 fill-current" />
                      <span>Chat</span>
                    </a>
                  </div>
                );
              })}
            </div>

            {isCompact && MEMBERS.length > 6 && (
              <p className="text-[10px] text-yellow-400 font-bold text-center mt-1">
                + {MEMBERS.length - 6} More Active Members
              </p>
            )}
          </div>

          {/* Bottom Organizing Banner */}
          <div className="pt-2">
            <div className="bg-yellow-400/10 border border-yellow-500/40 rounded-xl p-2 text-[11px] font-black text-yellow-300 uppercase tracking-wider">
              ORGANIZED BY {EVENT.organizer.toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay Expand Trigger Button */}
      {onZoom && (
        <button
          onClick={onZoom}
          className="w-full bg-slate-800/95 hover:bg-yellow-500 hover:text-slate-950 text-white py-2.5 px-4 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 border-t border-yellow-500/40 transition-colors"
        >
          <ZoomIn className="h-4 w-4" />
          <span>CLICK TO ENLARGE FULL POSTER</span>
        </button>
      )}
    </div>
  );
}
