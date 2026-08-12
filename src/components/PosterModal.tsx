import { useState } from "react";
import { EVENT, MEMBERS, getWhatsAppUrl, getCallUrl } from "../data/tournamentData";
import { X, Trophy, MessageCircle, Phone, Download, ShieldCheck, ZoomIn } from "lucide-react";

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PosterModal({ isOpen, onClose }: PosterModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Content Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-bold text-yellow-300 border border-yellow-500/40 mb-2">
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span>OFFICIAL EVENT ANNOUNCEMENT POSTER</span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white uppercase">
            {EVENT.title} {EVENT.year}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Date: {EVENT.date} | Venue: {EVENT.venue} | {EVENT.organizer}
          </p>
        </div>

        {/* High Definition Clean Digital Poster Replica Canvas */}
        <div className="relative rounded-2xl border-2 border-yellow-500/60 bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 p-6 sm:p-8 shadow-2xl overflow-hidden gold-border-glow">
          {/* Stadium Floodlights Glow Effect */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-yellow-500/20 to-transparent pointer-events-none" />

          <div className="relative z-10 text-center space-y-6">
            {/* Top Poster Ribbon */}
            <div className="flex flex-wrap items-center justify-between border-b border-yellow-500/40 pb-4 text-xs font-bold font-mono">
              <span className="bg-yellow-500 text-slate-950 px-3 py-1 rounded font-black uppercase">
                {EVENT.entryFee}
              </span>
              <span className="text-yellow-400 text-xl font-display font-black">
                {EVENT.year}
              </span>
            </div>

            {/* Poster Main Title */}
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-widest text-yellow-400 uppercase">
                TWO DAYS KNOCKOUT FOOTBALL TOURNAMENT
              </p>
              <div className="mt-2 inline-block rounded-xl border border-emerald-400/50 bg-slate-900/90 px-6 py-2">
                <p className="text-sm sm:text-base font-bold text-white">
                  Date : <span className="text-emerald-400">{EVENT.date}</span>
                </p>
                <p className="text-sm font-bold text-yellow-300 flex items-center justify-center gap-1 mt-0.5">
                  📍 {EVENT.venue}
                </p>
              </div>
            </div>

            {/* 9 Members Grid in Poster Format */}
            <div className="pt-2">
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4">
                — ACTIVE MEMBERS CONTACT DIRECTORY —
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MEMBERS.map((m) => {
                  const waUrl = getWhatsAppUrl(m.name, m.phone);
                  const callUrl = getCallUrl(m.phone);
                  return (
                    <div
                      key={m.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left hover:border-emerald-500 transition-all"
                    >
                      <p className="text-xs font-extrabold text-white uppercase truncate">
                        {m.name}
                      </p>
                      <p className="text-xs font-mono font-bold text-emerald-400">
                        M: {m.phone}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1 rounded bg-[#25D366] px-2 py-1 text-[11px] font-black text-slate-950"
                        >
                          <MessageCircle className="h-3 w-3" /> WA
                        </a>
                        <a
                          href={callUrl}
                          className="flex-1 flex items-center justify-center gap-1 rounded bg-slate-800 border border-slate-700 px-2 py-1 text-[11px] font-bold text-slate-200"
                        >
                          <Phone className="h-3 w-3 text-emerald-400" /> Call
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Poster Footer Ribbon */}
            <div className="pt-4 border-t border-slate-800">
              <p className="text-sm font-black text-white uppercase tracking-widest bg-emerald-950 border border-emerald-500/40 py-2 rounded-xl">
                {EVENT.organizer}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-800 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700 hover:text-white"
          >
            Close Poster Window
          </button>
        </div>
      </div>
    </div>
  );
}
