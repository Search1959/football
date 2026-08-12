import { EVENT, MEMBERS, getWhatsAppUrl, getCallUrl } from "../data/tournamentData";
import { Trophy, ShieldCheck, MessageCircle, Phone, ArrowUp, Share2 } from "lucide-react";

interface FooterProps {
  onOpenPosterModal: () => void;
}

export default function Footer({ onOpenPosterModal }: FooterProps) {
  const primaryMember = MEMBERS[0];
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 pb-24 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900 text-center md:text-left">
          {/* Left Title & Ward Info */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950 font-black">
                <Trophy className="h-4 w-4" />
              </div>
              <h3 className="font-heading text-lg font-black text-white uppercase tracking-tight">
                {EVENT.title} {EVENT.year}
              </h3>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              📅 {EVENT.date} • 📍 {EVENT.venue}
            </p>
            <p className="text-xs text-emerald-400 font-semibold mt-1 flex items-center justify-center md:justify-start gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Organized by {EVENT.organizer}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={getWhatsAppUrl(primaryMember.name, primaryMember.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-black text-slate-950 hover:bg-[#20bd5a] transition-all"
            >
              <MessageCircle className="h-3.5 w-3.5 fill-slate-950" />
              <span>WhatsApp</span>
            </a>

            <a
              href={getCallUrl(primaryMember.phone)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-3.5 py-2 text-xs font-bold text-slate-200 hover:text-white transition-all"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              <span>Call</span>
            </a>

            <button
              onClick={onOpenPosterModal}
              className="flex items-center gap-1.5 rounded-xl border border-yellow-500/40 bg-yellow-500/10 px-3.5 py-2 text-xs font-bold text-yellow-300 hover:bg-yellow-500/20 transition-all"
            >
              <span>Poster</span>
            </button>

            <button
              onClick={scrollToTop}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all"
              title="Back to Top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2 text-center">
          <p>© {EVENT.year} {EVENT.title}. All rights reserved.</p>
          <p className="text-slate-400">
            {EVENT.organizer} • {EVENT.venue} • {EVENT.entryFee}
          </p>
        </div>
      </div>
    </footer>
  );
}
