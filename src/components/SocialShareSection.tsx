import { useState } from "react";
import { getShareText } from "../data/tournamentData";
import { Share2, MessageCircle, Facebook, Copy, Check, Sparkles } from "lucide-react";

export default function SocialShareSection() {
  const [copied, setCopied] = useState(false);

  const shareText = getShareText();
  const encodedShareText = encodeURIComponent(shareText);

  const whatsAppShareUrl = `https://api.whatsapp.com/send?text=${encodedShareText}`;
  const pageUrl = typeof window !== "undefined" ? window.location.href : "https://football2026.app";
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="relative bg-slate-900 py-16 lg:py-20 border-b border-slate-800">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3.5 py-1 text-xs font-bold text-yellow-300 mb-3">
          <Share2 className="h-4 w-4" />
          <span>SPREAD THE WORD</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
          SHARE THE TOURNAMENT
        </h2>

        <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl mx-auto">
          Help bring the community together! Share this tournament page with your football friends, teams, local groups, and family on WhatsApp & Facebook.
        </p>

        {/* Share Buttons Container */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {/* WhatsApp Share */}
          <a
            href={whatsAppShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-[#25D366]/20 hover:bg-[#20bd5a] transition-all active:scale-95"
          >
            <MessageCircle className="h-5 w-5 fill-slate-950" />
            <span>Share on WhatsApp</span>
          </a>

          {/* Facebook Share */}
          <a
            href={facebookShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-xl bg-[#1877F2] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-[#1877F2]/20 hover:bg-[#166fe5] transition-all active:scale-95"
          >
            <Facebook className="h-5 w-5 fill-white" />
            <span>Share on Facebook</span>
          </a>

          {/* Copy Share Text / Link */}
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 text-sm font-bold text-slate-200 hover:border-emerald-500 hover:text-white transition-all active:scale-95"
          >
            {copied ? (
              <>
                <Check className="h-5 w-5 text-emerald-400" />
                <span className="text-emerald-400">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="h-5 w-5 text-slate-400" />
                <span>Copy Share Details</span>
              </>
            )}
          </button>
        </div>

        {/* Share Preview Snippet Card */}
        <div className="mt-8 mx-auto max-w-md rounded-2xl border border-slate-800 bg-slate-950 p-4 text-left text-xs font-mono text-slate-400 relative">
          <span className="text-[10px] font-bold uppercase text-yellow-400 block mb-1">WhatsApp Share Preview</span>
          <p className="whitespace-pre-line leading-relaxed text-slate-300">
            {shareText}
          </p>
        </div>
      </div>
    </section>
  );
}
