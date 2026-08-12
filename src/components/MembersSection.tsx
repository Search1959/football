import { useState } from "react";
import { MEMBERS, EVENT, getWhatsAppUrl, getCallUrl } from "../data/tournamentData";
import { MessageCircle, Phone, Search, ShieldCheck, UserCheck, Sparkles, Copy, Check } from "lucide-react";

export default function MembersSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const filteredMembers = MEMBERS.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.phone.includes(searchTerm)
  );

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  return (
    <section id="members" className="relative bg-slate-950 py-16 lg:py-24 border-b border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-slate-900 px-3.5 py-1 text-xs font-bold text-yellow-400 mb-3 uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span>ORGANIZING COMMITTEE • {EVENT.organizer}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-black italic text-white uppercase tracking-tight">
            CONTACT OUR <span className="text-green-500 italic">ACTIVE MEMBERS</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            For tournament information, participation details, team registrations, and event enquiries, contact any of our active members directly via WhatsApp or Phone call.
          </p>

          {/* Quick Member Search Input for Fast Mobile Access */}
          <div className="mt-6 max-w-md mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search member name or phone number..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/90 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* 9 Members Grid: 3 cols Desktop, 2 cols Tablet, 1 col Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => {
            const whatsAppUrl = getWhatsAppUrl(member.name, member.phone);
            const callUrl = getCallUrl(member.phone);
            const isCopied = copiedPhone === member.phone;

            return (
              <div
                key={member.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-xl transition-all duration-200 hover:border-green-500/50 hover:shadow-2xl hover:shadow-green-500/10 hover:-translate-y-1"
              >
                {/* Member Header & Avatar */}
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    {/* Member Avatar Circle */}
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20 border border-green-500/40 text-green-400 font-bold shrink-0">
                      <UserCheck className="h-6 w-6 text-green-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                          Active Member
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          27 Ward
                        </span>
                      </div>
                      <h3 className="text-base font-bold uppercase tracking-tight text-yellow-400 mt-1 truncate">
                        {member.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-white mt-0.5">
                        <span>+91 {member.phone}</span>
                        <button
                          onClick={() => handleCopyPhone(member.phone)}
                          className="text-slate-400 hover:text-green-400 transition-colors"
                          title="Copy phone number"
                        >
                          {isCopied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
                  {/* WhatsApp Button */}
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-1 py-2.5 bg-green-600 hover:bg-green-500 rounded-lg text-xs font-black text-white text-center uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all"
                  >
                    <MessageCircle className="h-4 w-4 fill-current" />
                    <span>WhatsApp</span>
                  </a>

                  {/* Call Button */}
                  <a
                    href={callUrl}
                    className="col-span-1 py-2.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-bold text-white text-center uppercase tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                  >
                    <Phone className="h-4 w-4 text-green-400" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12 rounded-2xl border border-dashed border-slate-800 bg-slate-900/50">
            <p className="text-sm text-slate-400">No members found matching "{searchTerm}"</p>
            <button
              onClick={() => setSearchTerm("")}
              className="mt-3 text-xs font-bold text-emerald-400 hover:underline"
            >
              Show all 9 active members
            </button>
          </div>
        )}

        {/* Bottom Helper text */}
        <div className="mt-10 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-yellow-400" />
          <span>Click any WhatsApp button to send a pre-filled tournament inquiry directly!</span>
        </div>
      </div>
    </section>
  );
}
