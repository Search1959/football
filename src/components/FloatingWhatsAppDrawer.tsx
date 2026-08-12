import { useState } from "react";
import { MEMBERS, getWhatsAppUrl } from "../data/tournamentData";
import { MessageCircle, X, ChevronRight, ShieldCheck, Send } from "lucide-react";

export default function FloatingWhatsAppDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
      {/* Expanded Popover List */}
      {isOpen && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border-2 border-[#25D366] bg-slate-900 p-4 shadow-2xl backdrop-blur-lg animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366] text-slate-950 font-bold">
                <MessageCircle className="h-4 w-4 fill-slate-950" />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-white">Active Member Chat</p>
                <p className="text-[10px] text-emerald-400 font-medium">Select a 27 Ward member</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 max-h-64 overflow-y-auto space-y-2 pr-1">
            {MEMBERS.map((m) => (
              <a
                key={m.id}
                href={getWhatsAppUrl(m.name, m.phone)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl bg-slate-950 p-2.5 border border-slate-800 hover:border-[#25D366] hover:bg-[#25D366]/10 transition-all group"
              >
                <div className="min-w-0 pr-2">
                  <p className="text-xs font-bold text-white uppercase truncate group-hover:text-[#25D366]">
                    {m.name}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400">+91 {m.phone}</p>
                </div>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366] text-slate-950 shrink-0 font-bold group-hover:scale-110 transition-transform">
                  <Send className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-slate-950 shadow-2xl hover:bg-[#20bd5a] transition-all active:scale-95 whatsapp-btn-glow font-black text-xs sm:text-sm"
        aria-label="Open WhatsApp contacts"
      >
        <MessageCircle className="h-6 w-6 fill-slate-950" />
        <span className="hidden sm:inline uppercase">WhatsApp Active Members</span>
        <span className="inline-flex h-2 w-2 rounded-full bg-slate-950 animate-ping" />
      </button>
    </div>
  );
}
