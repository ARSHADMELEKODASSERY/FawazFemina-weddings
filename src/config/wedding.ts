// All invitation content lives here. Edit freely — no text is hard-coded in components.
import moment1 from "@/assets/moment-1.jpg";
import moment2 from "@/assets/moment-2.jpg";
import moment3 from "@/assets/moment-3.jpg";
import weddingMusic from "@/assets/wedding-instrumental.mp3.asset.json";

export type WeddingEvent = {
  id: string;
  title: string;
  start: string; // ISO with offset, e.g. 2026-12-18T17:00:00+05:30
  end: string;
  venue: string;
  address: string;
  mapsUrl: string;
  note?: string;
};

export type WeddingPerson = {
  name: string;
  fullName: string;
  title?: string;
  parentsLabel: string;
  parents: string;
  address: string;
  grandparents: string;
  portrait: string;
};

export function personName(person: Pick<WeddingPerson, "name" | "title">) {
  return [person.title?.trim(), person.name].filter(Boolean).join(" ");
}

export const wedding = {
  timezone: "Asia/Kolkata",
  tagline: "Together with their families",
  invocation: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  invitation: "With great pleasure we invite you and your family to share in the happiness of our wedding ceremony of our beloved son",
  familyLabels: { groom: "The Groom", bride: "The Bride" },
  monogram: { groom: "S", bride: "A" },
  splash: { prompt: "Tap to open the invitation", subtitle: "A celebration of love" },
  bride: {
    name: "Anjuna Parveen",
    fullName: "Anjuna Parveen",
    title: "",
    parentsLabel: "Daughter of",
    parents: "Mr. Kunhimoinkutty MC & Mrs. Suhara P",
    address: "Melechitadi House, Kanniparamb, Mavoor",
    grandparents: "",
    portrait: "" as string, // e.g. "/assets/bride.webp"
  } satisfies WeddingPerson,
  groom: {
    name: "Shameem Shah",
    fullName: "Shameem Shah",
    title: "",
    parentsLabel: "Son of",
    parents: "Mr. Muhammed Abbas TC & Mrs. Thahira Mk",
    address: "Vellekatt House, Chaliyappadam, Chaliyam",
    grandparents: "Grand s/o Late Muhammed Tc & Mohammed kutty Haji Mk",
    portrait: "" as string,
  } satisfies WeddingPerson,
  mainDate: "2026-12-20T18:00:00+05:30",
  secondaryDate: "1448 Rajab —11",
  countdown: {
    before: "Celebration begins in",
    dayOf: "Today is the day",
    after: "Thank you for celebrating with us",
    units: ["Days", "Hours", "Minutes", "Seconds"],
  },
  sections: {
    families: { eyebrow: "With the blessings of", title: "Our Families" },
    events: { eyebrow: "Join us for", title: "The Wedding" },
    gallery: { eyebrow: "A few frames", title: "Our Moments" },
    rsvp: { eyebrow: "Kindly respond", title: "RSVP", deadline: "" },
    contact: { eyebrow: "For any queries", title: "Get in Touch" },
  },
  events: [
    {
      id: "wedding",
      title: "Wedding",
      start: "2026-12-20T18:00:00+05:30",
      end: "2026-12-20T21:00:00+05:30",
      venue: "Ferry Land",
      address: "Karuvanthuruthy",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ferry+Land+Karuvanthuruthy",
    },
  ] as WeddingEvent[],
  gallery: [
    { src: moment1, alt: "The couple walking hand in hand through a garden at sunset" },
    { src: moment2, alt: "Candlelit reception table with blush peonies" },
    { src: moment3, alt: "Two gold rings resting on peony petals" },
  ],
  contacts: [] as { name: string; role: string; phone: string }[],
  closing: {
    message: "Your gracious presence and prayers will be a blessing for the couple",
    signoff: "With love",
    names: "Zayyan, Family & Friends",
    share: "Share invitation",
  },
  features: { gallery: false, rsvp: false, music: true, video: false },
  media: {
    music: weddingMusic.url,
    video: "/assets/hero.mp4",
    videoPoster: "",
  },
  dock: { events: "Events", contact: "Contact", save: "Save", location: "Location" },
  rsvpCopy: {
    name: "Your name",
    guests: "Number of guests",
    attending: "Will you attend?",
    yes: "Joyfully accept",
    no: "Regretfully decline",
    message: "A note for the couple (optional)",
    submit: "Send RSVP",
    success: "Thank you! Your response has been received.",
  },
  site: {
    title: "Shameem Shah & Anjuna Parveen — Wedding Invitation",
    description: "Celebrate the wedding of Shameem Shah & Anjuna Parveen on Sunday, 20 December 2026, from 6:00 pm to 9:00 pm at Ferry Land, Karuvanthuruthy.",
  },
};

export type Wedding = typeof wedding;

export const coupleName = `${personName(wedding.groom)} & ${personName(wedding.bride)}`;
