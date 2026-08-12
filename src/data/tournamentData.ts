export interface Member {
  id: string;
  name: string;
  phone: string;
  role?: string;
  avatarSeed: string;
}

export interface TournamentEvent {
  title: string;
  subtitle: string;
  year: string;
  date: string;
  shortDate: string;
  venue: string;
  cityArea: string;
  entryFee: string;
  organizer: string;
  tagline: string;
  mapLocationUrlName: string;
  googleMapsSearchUrl: string;
}

export const EVENT: TournamentEvent = {
  title: "TWO DAYS KNOCKOUT FOOTBALL TOURNAMENT",
  subtitle: "Inter-Community Championship 2026",
  year: "2026",
  date: "15th & 16th August 2026",
  shortDate: "15 & 16 Aug 2026",
  venue: "Haritaki Bagan Lane",
  cityArea: "Kolkata, West Bengal",
  entryFee: "No Entry Fees",
  organizer: "27 No. Ward Active Member",
  tagline: "Football • Competition • Community • Sportsmanship",
  mapLocationUrlName: "Haritaki Bagan Lane",
  googleMapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Haritaki+Bagan+Lane+Kolkata"
};

export const MEMBERS: Member[] = [
  {
    id: "1",
    name: "Jay Narayan Singh",
    phone: "9874833503",
    role: "Active Member",
    avatarSeed: "JaySingh"
  },
  {
    id: "2",
    name: "Shyamal Sarkar",
    phone: "6289251337",
    role: "Active Member",
    avatarSeed: "Shyamal"
  },
  {
    id: "3",
    name: "Kushal Jaiswal",
    phone: "8017789477",
    role: "Active Member",
    avatarSeed: "Kushal"
  },
  {
    id: "4",
    name: "Asit Kr Patak",
    phone: "7980740728",
    role: "Active Member",
    avatarSeed: "AsitPatak"
  },
  {
    id: "5",
    name: "Manoj Singh",
    phone: "7004047491",
    role: "Active Member",
    avatarSeed: "ManojSingh"
  },
  {
    id: "6",
    name: "Dinanath Shaw",
    phone: "7980446822",
    role: "Active Member",
    avatarSeed: "Dinanath"
  },
  {
    id: "7",
    name: "Amit Kr. Das",
    phone: "9073609233",
    role: "Active Member",
    avatarSeed: "AmitDas"
  },
  {
    id: "8",
    name: "Trived Kr. Jaiswal",
    phone: "8777846610",
    role: "Active Member",
    avatarSeed: "Trived"
  },
  {
    id: "9",
    name: "Saradindu Chakraborty",
    phone: "8617774951",
    role: "Active Member",
    avatarSeed: "Saradindu"
  }
];

export const HIGHLIGHTS = [
  {
    title: "COMPETITIVE FOOTBALL",
    desc: "Experience exciting knockout football matches with top local teams.",
    icon: "⚽"
  },
  {
    title: "KNOCKOUT FORMAT",
    desc: "High-stakes, single-elimination matches where every single goal matters.",
    icon: "🏆"
  },
  {
    title: "COMMUNITY SPIRIT",
    desc: "Bringing local residents, fans and sports lovers together in 27 No. Ward.",
    icon: "🤝"
  },
  {
    title: "TWO DAYS OF ACTION",
    desc: "48 hours of football passion, thrill, commentary, and community celebration.",
    icon: "🎉"
  }
];

/**
 * Helper to generate WhatsApp pre-filled chat link with Indian country code +91
 */
export function getWhatsAppUrl(memberName: string, phone: string, customMessage?: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  
  const defaultText = `Hello ${memberName}, I would like to know more about the Two Days Knockout Football Tournament on 15th & 16th August 2026 at Haritaki Bagan Lane.`;
  const textToUse = customMessage || defaultText;
  
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(textToUse)}`;
}

/**
 * Helper to generate direct phone call link
 */
export function getCallUrl(phone: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  return `tel:+91${cleanPhone}`;
}

/**
 * Generate share text for WhatsApp/Social media
 */
export function getShareText(currentUrl?: string): string {
  const pageUrl = currentUrl || (typeof window !== "undefined" ? window.location.href : "https://football2026.app");
  return `⚽ TWO DAYS KNOCKOUT FOOTBALL TOURNAMENT 2026\n\n📅 Date: 15th & 16th August 2026\n📍 Venue: Haritaki Bagan Lane\n🎟 Entry: NO ENTRY FEES\n\nOrganized by 27 No. Ward Active Members.\n\nFor details & participation, check the event page:\n${pageUrl}`;
}
