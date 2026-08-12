import { MEMBERS, getWhatsAppUrl } from "../data/tournamentData";
import { MessageCircle, Sparkles, Send } from "lucide-react";

export default function WhatsAppQuickSection() {
  return (
    <section id="quick-contact" className="relative bg-gradient-to-b from-slate-900 via-emerald-950/40 to-slate-950 py-16 lg:py-24 border-b border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/20 px-3.5 py-1 text-xs font-bold text-[#25D366] border border-[#25D366]/40 mb-3">
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>INSTANT WHATSAPP DIRECT CONNECT</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-black italic text-white uppercase tracking-tight">
            NEED TO <span className="text-green-500 italic">KNOW MORE?</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 mt-2">
            Contact any of our tournament members directly on WhatsApp for instant replies regarding match rules, schedules, and team participation.
          </p>
        </div>

        {/* Quick WhatsApp Members Chips / Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
          {MEMBERS.map((member) => {
            const whatsAppUrl = getWhatsAppUrl(member.name, member.phone);
            return (
              <a
                key={member.id}
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#25D366]/30 bg-slate-900/90 p-3.5 hover:border-[#25D366] hover:bg-[#25D366]/10 transition-all duration-200 active:scale-95 shadow-md"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366] text-slate-950 shrink-0 font-bold shadow-sm group-hover:scale-105 transition-transform">
                    <MessageCircle className="h-5 w-5 fill-slate-950" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white uppercase truncate group-hover:text-[#25D366] transition-colors">
                      {member.name}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400">
                      +91 {member.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1 text-[11px] font-black text-white shrink-0 shadow">
                  <span>WHATSAPP</span>
                  <Send className="h-3 w-3" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
