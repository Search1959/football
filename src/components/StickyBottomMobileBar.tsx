import { MEMBERS, getWhatsAppUrl, getCallUrl } from "../data/tournamentData";
import { MessageCircle, Phone, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function StickyBottomMobileBar() {
  const [showMemberPicker, setShowMemberPicker] = useState(false);

  // Default to first member for immediate quick tap
  const primaryMember = MEMBERS[0];
  const primaryWhatsAppUrl = getWhatsAppUrl(primaryMember.name, primaryMember.phone);
  const primaryCallUrl = getCallUrl(primaryMember.phone);

  return (
    <>
      {/* Quick Member Selection Drawer for Mobile */}
      {showMemberPicker && (
        <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm sm:hidden flex flex-col justify-end">
          <div className="bg-slate-900 border-t-2 border-emerald-500 rounded-t-3xl p-5 max-h-[75vh] overflow-y-auto space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div>
                <p className="text-xs font-bold text-emerald-400 uppercase">27 Ward Active Members</p>
                <h4 className="text-sm font-black text-white">Select a member to WhatsApp or Call</h4>
              </div>
              <button
                onClick={() => setShowMemberPicker(false)}
                className="text-xs font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg"
              >
                Close
              </button>
            </div>

            <div className="space-y-2 pt-1">
              {MEMBERS.map((m) => (
                <div key={m.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-bold text-white uppercase truncate">{m.name}</p>
                    <p className="text-[10px] font-mono text-slate-400">+91 {m.phone}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={getWhatsAppUrl(m.name, m.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-[#25D366] px-2.5 py-1.5 text-[11px] font-black text-slate-950 flex items-center gap-1"
                    >
                      <MessageCircle className="h-3.5 w-3.5 fill-slate-950" /> WA
                    </a>
                    <a
                      href={getCallUrl(m.phone)}
                      className="rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-[11px] font-bold text-slate-200 flex items-center gap-1"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-400" /> Call
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Bar - Only visible on mobile/small viewports */}
      <div className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-slate-950/95 border-t border-emerald-500/40 p-2.5 backdrop-blur-md shadow-2xl">
        <div className="grid grid-cols-12 gap-2 items-center">
          {/* Member Picker Trigger */}
          <button
            onClick={() => setShowMemberPicker(!showMemberPicker)}
            className="col-span-3 flex flex-col items-center justify-center rounded-xl bg-slate-900 border border-slate-800 py-2 text-slate-300 active:scale-95 text-center"
          >
            <ChevronUp className="h-4 w-4 text-emerald-400" />
            <span className="text-[10px] font-bold uppercase text-slate-300">9 Members</span>
          </button>

          {/* Quick WhatsApp Button */}
          <a
            href={primaryWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-5 flex items-center justify-center gap-1.5 rounded-xl bg-green-600 py-2.5 text-xs font-black text-white shadow-md active:scale-95"
          >
            <MessageCircle className="h-4 w-4 fill-current" />
            <span>WHATSAPP</span>
          </a>

          {/* Quick Call Button */}
          <a
            href={primaryCallUrl}
            className="col-span-4 flex items-center justify-center gap-1.5 rounded-xl bg-slate-700 py-2.5 text-xs font-bold text-white shadow-md active:scale-95"
          >
            <Phone className="h-4 w-4 text-green-400" />
            <span>CALL</span>
          </a>
        </div>
      </div>
    </>
  );
}
